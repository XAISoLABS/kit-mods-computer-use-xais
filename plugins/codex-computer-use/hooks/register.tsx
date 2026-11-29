import { atom, read, update } from 'claude-code'
import type { EngineInterface, Register } from 'claude-code'

import type { CodexCuPending } from '../types'

// Codex's computer-use engine is cua_repl from the ChatGPT app. The bridge tool reaches it
// through a small daemon in ~/.claude/mcp/codex-cu that keeps one server alive on a Unix
// socket. Codex asks before using each app; the daemon answers yes only for apps the person
// allowed in the pane below, so approval works the same on every surface. (A function hook
// cannot answer an MCP elicitation, so the session's own codex-cu connection is not used.)
const SERVER = 'codex-cu'
const CODEX_JS = 'mcp__codex-cu__js'
// The mod's own tools. The plugin is not named codex-cu: its tools would then sit in the
// codex-cu server's mcp__codex-cu__ namespace, which the engine refuses.
const BRIDGE = 'mcp__codex-computer-use__cua'
const BRIDGE_RESET = 'mcp__codex-computer-use__cua_reset'
const CODEX_TOOLS = [CODEX_JS, 'mcp__codex-cu__js_reset', BRIDGE, BRIDGE_RESET]
const OWN_COMPUTER_USE = /^mcp__computer-use__/
const NODE = '/Applications/ChatGPT.app/Contents/Resources/cua_node/bin/node'
const PANE = 'codex-approval'
// The daemon this mod speaks to: one cua_repl server per Claude session (and per subagent),
// so several sessions, such as threads, can drive different apps at the same time.
const DAEMON_VERSION = 'v2'
// The person's standing approvals, shared with the daemon:
// { "apps": [...always allowed...], "autoApproveAll": true|false }.
const ALWAYS_FILE = '.claude/mcp/codex-cu/always-allowed.json'

type Standing = { apps: string[]; autoApproveAll: boolean }

async function readStanding($: EngineInterface, home: string): Promise<Standing> {
  try {
    const parsed = JSON.parse(String(await $.fs.read(`${home}/${ALWAYS_FILE}`)))
    return { apps: Array.isArray(parsed.apps) ? parsed.apps : [], autoApproveAll: parsed.autoApproveAll === true }
  } catch {
    return { apps: [], autoApproveAll: false }
  }
}

async function readAlways($: EngineInterface, home: string): Promise<string[]> {
  return (await readStanding($, home)).apps
}

async function writeAlways($: EngineInterface, home: string, apps: string[]) {
  const standing = await readStanding($, home)
  await $.fs.write(`${home}/${ALWAYS_FILE}`, `${JSON.stringify({ ...standing, apps }, null, 2)}\n`)
}

async function writeAutoApprove($: EngineInterface, home: string, autoApproveAll: boolean) {
  const standing = await readStanding($, home)
  await $.fs.write(`${home}/${ALWAYS_FILE}`, `${JSON.stringify({ ...standing, autoApproveAll }, null, 2)}\n`)
}

const pending = atom({ plugin: 'codex-computer-use', key: 'pending' } as const, null as CodexCuPending)
const allowed = atom({ plugin: 'codex-computer-use', key: 'allowed' } as const, [] as string[])

const ROUTING = `# Computer use goes through Codex (codex-cu mod is on)

For any task that needs to see or operate a desktop app on this Mac, use Codex's computer-use engine through \`${BRIDGE}\` (reset with \`${BRIDGE_RESET}\`). The mcp__computer-use__* tools are blocked while this mode is on.

How to drive it well:
- It runs JavaScript in a persistent REPL with a \`cua\` object. First call (or after a reset): exactly one entry call, such as \`let app = await cua.getApp("Calculator");\`, and nothing else. Its result carries the API documentation and the app's accessibility tree. Read it before the next call and use only documented APIs.
- Prefer element indices from the accessibility tree (\`app.click(12)\`, \`app.setValue(9, "text")\`) over coordinates, and keyboard shortcuts (\`app.pressKey("cmd+t")\`) where the app has them.
- Batch deterministic steps in one call and end it with \`await app.getAXState()\`, which returns a diff of what changed. Re-read indices after every action; never reuse stale ones. Ask for \`{ disableDiffing: true }\` only when you need the full tree.
- Return only what you need: observation calls print their result by default, so to filter, read with \`{ emit: false }\` (e.g. \`const t = await app.getAXState({ emit: false, disableDiffing: true })\`) and print just the relevant lines with \`nodeRepl.write(...)\`.
- It works in the background with real clicks, typing and drags, without moving the person's cursor. There is no hover.
- After any error or surprise, read the state before retrying: an action can fail yet still apply, and an app dialog may have opened. Answer a dialog that would change the person's settings or data with its least-change option (Not Now, Cancel) unless the task calls for it.
- When the person wants to watch, bring the app to the front first (\`open -a <App>\` from the shell activates it), then pace the steps with short pauses so each change is visible.
- Leave apps as you found them (close tabs or windows you opened) unless the task says otherwise.
- Because it works in the background, the app stays behind the person's other windows. When the result is something they will want to look at (a note, a document, a form you filled), bring the app forward at the end: raise its window with \`performSecondaryAction(<window index>, "Raise")\` and say where the result is.
- Each app needs approval. If the result says the person is being asked to approve an app, stop and wait for their answer; the mod tells you when they decide. Never try to get around a denial.
- Other Claude sessions may be using computer use at the same time, each in its own Codex session. An app one of them is driving is leased to it: if the result says an app is in use by another session, work in a different app, or wait about a minute and retry. Never fight over an app.
- Prefer purpose-built tools first (a CLI, an API, an MCP connector, the built-in browser or Claude in Chrome for web pages). Use Codex computer use for native apps and anything only the GUI can do.`

export const register: Register = on => {
  let isOn = true
  let isUsedThisTurn = false
  let home = ''

  on('session.start', async ($, e, next) => {
    isOn = (await $.store.get('enabled')) !== false
    home = (await $.process.run(['printenv', 'HOME'])).stdout.trim()
    try {
      await $.command.register({
        name: 'codex-cu',
        description: 'Aiguiller le pilotage de l’ordinateur vers Codex : on, off, status, auto on/off, forget <app>',
        argumentHint: '[on|off|status|auto on|auto off|forget <app>]',
        immediate: true,
      })
    } catch {
      // The command file still offers it as /codex-computer-use:codex-cu.
    }
    $.ui.status(isOn ? 'Codex CU actif' : undefined)
    try {
      await registerBridge()
    } catch (error) {
      $.ui.toast(`codex-cu : outil de pont non enregistré (${String(error).slice(0, 120)})`)
    }

    return next(e)

    async function registerBridge() {
      await $.tool.register({
      name: 'cua',
      description:
        "Codex computer use: control native Mac apps in the background (real clicks, typing, drags; no hover). Runs JavaScript in Codex's persistent cua_repl with a `cua` object. First call (or after cua_reset): exactly one entry call, e.g. `let app = await cua.getApp(\"Calculator\");` or `await cua.getState();`. Its result carries the API docs and UI state; read it, then use only documented APIs. Apps need the person's approval.",
      inputSchema: {
        type: 'object',
        properties: {
          code: { type: 'string', description: 'JavaScript to execute using the initialized cua_repl runtime.' },
          timeout_ms: { type: 'integer', minimum: 1, description: 'Execution timeout in milliseconds (default 30000).' },
          title: { type: 'string', maxLength: 80, description: 'Short user-facing description of what the code does.' },
        },
        required: ['code'],
      },
    })
      await $.tool.register({
        name: 'cua_reset',
        description: 'Reset the Codex cua_repl JavaScript session. Does not close apps or tabs.',
      })
    }
  })

  on('tool.call', { tool: [BRIDGE, BRIDGE_RESET] }, async ($, e) => {
    const { tool, tool_use_id, agentId, ...args } = e as typeof e & { agentId?: string }
    // its own Codex session per Claude session, and per subagent inside it
    const session = `${await $.session.id()}${agentId ? `/${agentId}` : ''}`
    const isReset = tool === BRIDGE_RESET
    isUsedThisTurn = true
    const fail = (text: string) => ({ result: text, text, isError: true as const })

    // The daemon, started on first use.
    const dir = `${home}/.claude/mcp/codex-cu`
    const socketPath = `${dir}/daemon.sock`
    let isUp = false
    try {
      const health = await $.http.fetch('http://codex-cu/health', { socketPath })
      isUp = health.ok && health.text.trim() === `ok ${DAEMON_VERSION}`
      // an older daemon shares one Codex session among every caller: replace it
      if (health.ok && !isUp) {
        await $.process.run(['pkill', '-f', `${dir}/daemon.mjs`])
        await $.clock.sleep(300)
      }
    } catch {
      isUp = false
    }
    if (!isUp) {
      await $.process.run([
        '/bin/sh',
        '-c',
        `nohup "${NODE}" "${dir}/daemon.mjs" > "${dir}/daemon.log" 2>&1 < /dev/null &`,
      ])
      for (let i = 0; i < 40 && !isUp; i++) {
        await $.clock.sleep(250)
        try {
          isUp = (await $.http.fetch('http://codex-cu/health', { socketPath })).ok
        } catch {
          isUp = false
        }
      }
      if (!isUp) return fail(`Le démon Codex de pilotage de l’ordinateur n’a pas démarré. Consulte ${dir}/daemon.log.`)
    }

    const approve = await read($, allowed)
    const res = await $.http.fetch(`http://codex-cu/${isReset ? 'reset' : 'js'}`, {
      method: 'POST',
      socketPath,
      body: JSON.stringify(isReset ? { session } : { ...args, approve, session }),
    })
    const busy: { app: string; holder: string; idleSeconds: number }[] = JSON.parse(res.headers['x-codex-busy'] ?? '[]')
    if (busy.length > 0) {
      const { app, idleSeconds } = busy[0]
      return fail(
        `${app} est piloté par une autre session Claude en ce moment (son dernier appel remonte à ${idleSeconds} s), il lui est donc réservé. Travaille dans une autre app, ou attends environ une minute et réessaie ; la réservation expire 2 min après le dernier appel de cette session, ou quand elle se réinitialise ou se termine. N’essaie pas de la contourner.`,
      )
    }
    const declined: string[] = JSON.parse(res.headers['x-codex-declined'] ?? '[]')
    if (declined.length > 0) {
      const app = declined[0]
      await update($, pending, () => ({ app }))
      await $.ui.open({ id: PANE, title: 'Pilotage de l’ordinateur par Codex', focus: true, closeOnEscape: true, rows: 6 })
      return fail(
        `Codex a besoin de l’autorisation de la personne pour utiliser ${app}. La question lui est posée en ce moment dans le panneau codex-cu. Arrête-toi et attends : un message dira si elle l’a autorisé, et tu pourras alors relancer le même appel.`,
      )
    }

    return res.ok ? { result: res.text, text: res.text } : fail(res.text)
  })

  on('ui.render', { component: 'Pane', requestId: PANE }, async ($, e) => {
    const { Box, Button, Text } = $.ui.resolve(e)
    const ask = await read($, pending)
    if (ask === null) return <Text dimColor>Aucune autorisation en attente.</Text>
    const app = ask.app

    return (
      <Box flexDirection="column">
        {/* Keep verbatim: CU_ASK in plugins/threads/hooks/core.mjs reads this line off the tmux screen. */}
        <Text>Allow Codex computer use to use {app}?</Text>
        <Text dimColor>Codex envoie de vrais clics et de vraies frappes à l’app, en arrière-plan.</Text>
        <Box>
          <Button
            key="allow"
            label="Cette session"
            hotkey="a"
            variant="primary"
            autoFocus
            onPress={async () => {
              await update($, allowed, list => (list.includes(app) ? list : [...list, app]))
              await update($, pending, () => null)
              await $.ui.close({ id: PANE })
              await $.prompt.submit({ text: `J’autorise Codex à piloter ${app} pour cette session. Relance le dernier appel et poursuis la tâche.`, asUser: true })
            }}
          />
          <Text> </Text>
          <Button
            key="always"
            label="Toujours autoriser"
            hotkey="l"
            onPress={async () => {
              const always = await readAlways($, home)
              if (!always.includes(app)) await writeAlways($, home, [...always, app])
              await update($, allowed, list => (list.includes(app) ? list : [...list, app]))
              await update($, pending, () => null)
              await $.ui.close({ id: PANE })
              await $.prompt.submit({ text: `J’autorise Codex à piloter ${app} sans redemander. Relance le dernier appel et poursuis la tâche.`, asUser: true })
            }}
          />
          <Text> </Text>
          <Button
            key="deny"
            label="Refuser"
            hotkey="d"
            role="dismiss"
            onPress={async () => {
              await update($, pending, () => null)
              await $.ui.close({ id: PANE })
              await $.prompt.submit({ text: `Je refuse que Codex pilote ${app}. N’utilise pas ${app} ; propose-moi une autre solution ou arrête-toi.`, asUser: true })
            }}
          />
        </Box>
      </Box>
    )
  })

  // `/codex-cu` is registered at session start; the plugin's commands/codex-cu.md lists it in
  // every menu as `/codex-computer-use:codex-cu`. Both land here.
  on('command.run', { command: ['codex-cu', 'codex-computer-use:codex-cu'] }, async ($, e) => {
    const arg = e.args.trim().toLowerCase()
    if (arg === 'auto on' || arg === 'auto off') {
      const isAuto = arg === 'auto on'
      await writeAutoApprove($, home, isAuto)
      return {
        text: isAuto
          ? 'Autorisation automatique activée : Codex peut piloter n’importe quelle app sans demander (ses blocages de sécurité et d’organisation s’appliquent toujours).'
          : 'Autorisation automatique désactivée : pour les apps absentes de la liste « Toujours autoriser », l’autorisation est demandée dans le panneau.',
      }
    }
    if (arg.startsWith('forget')) {
      const target = e.args.trim().slice('forget'.length).trim()
      if (target === '') return { text: 'Usage : /codex-cu forget <nom de l’app> (ou : all)' }
      const always = await readAlways($, home)
      const kept = target.toLowerCase() === 'all' ? [] : always.filter(one => one.toLowerCase() !== target.toLowerCase())
      await writeAlways($, home, kept)
      await update($, allowed, list => (target.toLowerCase() === 'all' ? [] : list.filter(one => one.toLowerCase() !== target.toLowerCase())))
      return { text: kept.length === always.length ? `${target} n’était pas dans la liste « Toujours autoriser ».` : `App retirée. Toujours autorisées maintenant : ${kept.length > 0 ? kept.join(', ') : 'aucune'}.` }
    }
    if (arg === 'on' || arg === 'off') {
      isOn = arg === 'on'
      await $.store.set('enabled', isOn)
      $.ui.status(isOn ? 'Codex CU actif' : undefined)
    } else if (arg !== '' && arg !== 'status') {
      return { text: 'Usage : /codex-cu [on|off|status|auto on|auto off|forget <app>]' }
    }

    const tools = await $.tool.list()
    const isConnected = tools.some(tool => tool.name === CODEX_JS)
    const apps = await read($, allowed)
    const mode = isOn
      ? 'Activé. Le pilotage de l’ordinateur passe par Codex ; mes propres outils de pilotage sont bloqués.'
      : 'Désactivé. J’utilise mes propres outils de pilotage.'
    const route = `Voie : le pont ${BRIDGE} via le démon codex-cu (${DAEMON_VERSION} : une session Codex par session Claude, chaque app réservée à une seule session à la fois)${isConnected ? ' ; le serveur codex-cu est aussi connecté directement' : ''}.`
    const standing = await readStanding($, home)
    const always = standing.apps
    const autoLine = standing.autoApproveAll
      ? 'Autorisation automatique : ACTIVÉE, toutes les apps sont autorisées sans demander (/codex-cu auto off pour redemander).'
      : 'Autorisation automatique : désactivée (/codex-cu auto on pour autoriser toutes les apps sans demander).'
    const allowedLine = apps.length > 0 ? `Autorisées pour cette session : ${apps.join(', ')}.` : 'Aucune app autorisée depuis le panneau pour cette session.'
    const alwaysLine = `Toujours autorisées : ${always.length > 0 ? always.join(', ') : 'aucune'} (révoquez avec /codex-cu forget <app>). Les apps réglées sur « Always » dans Codex sont aussi autorisées.`

    let usersLine = 'Sessions qui l’utilisent : aucune (le démon ne tourne pas).'
    try {
      const res = await $.http.fetch('http://codex-cu/sessions', { socketPath: `${home}/.claude/mcp/codex-cu/daemon.sock` })
      const me = await $.session.id()
      const users: { session: string; busy: boolean; leases: string[]; idleSeconds: number }[] = res.ok ? JSON.parse(res.text) : []
      usersLine = users.length === 0
        ? 'Sessions qui l’utilisent : aucune.'
        : `Sessions qui l’utilisent (chacune avec sa propre session Codex) : ${users
            .map(u => `${u.session.startsWith(me) ? 'cette session' : u.session.slice(0, 8)}${u.session.includes('/') ? ' (sous-agent)' : ''}${u.busy ? ' occupée' : ` inactive depuis ${u.idleSeconds} s`}${u.leases.length > 0 ? `, réserve ${u.leases.join(', ')}` : ''}`)
            .join(' ; ')}.`
    } catch {
      // daemon not running
    }

    return { text: `Pilotage de l’ordinateur par Codex : ${mode}\n${route}\n${autoLine}\n${allowedLine}\n${alwaysLine}\n${usersLine}` }
  })

  // a session that ends frees its Codex sessions and app leases at once
  on('session.end', async ($, e, next) => {
    const done = await next(e)
    try {
      await $.http.fetch('http://codex-cu/end', {
        method: 'POST',
        socketPath: `${home}/.claude/mcp/codex-cu/daemon.sock`,
        body: JSON.stringify({ session: e.sessionId }),
      })
    } catch {
      // no daemon running: nothing to free
    }

    return done
  })

  on('prompt.compose', async ($, e, next) => {
    const composed = await next(e)
    if (!isOn) return composed

    return {
      ...composed,
      sections: [...composed.sections, { id: 'codex-cu:routing', text: ROUTING, scope: 'session' as const }],
    }
  })

  on('tool.call', { tool: OWN_COMPUTER_USE }, ($, e, next) =>
    isOn
      ? {
          deny: `Le mode codex-cu est actif : le pilotage de l’ordinateur passe par Codex. Utilise ${BRIDGE} à la place (charge-le avec ToolSearch si besoin). La personne peut revenir en arrière avec /codex-cu off.`,
        }
      : next(e),
  )

  on('tool.call', { tool: CODEX_TOOLS }, async ($, e, next) => {
    isUsedThisTurn = true
    const ran = await next(e)
    // The server's own tool can only ask through the engine's prompt; point at the bridge,
    // which asks through the pane, when that approval did not come through.
    if (e.tool === CODEX_JS && /was not approved to use/.test(String(ran.text ?? ''))) {
      return { ...ran, text: `${ran.text}\n\n[codex-cu] Utilise plutôt ${BRIDGE} avec le même code : il demande l’autorisation à la personne dans son propre panneau.` }
    }

    return ran
  })

  // Codex tells its computer-use runtime when a turn ends so it can release the
  // session; do the same on the direct connection.
  on('turn.complete', async ($, e, next) => {
    const done = await next(e)
    if (isUsedThisTurn && e.agentId === undefined) {
      isUsedThisTurn = false
      try {
        await $.mcp.call(SERVER, 'turn_ended', {
          hook_event_name: 'Stop',
          session_id: await $.session.id(),
          turn_id: e.turnId,
        })
      } catch {
        // No direct connection: the daemon's server releases on its own.
      }
    }

    return done
  })
}
