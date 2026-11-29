#!/usr/bin/env python3
"""Vérifie les prérequis, puis installe cette marketplace locale si --apply est demandé."""
import argparse, json, os, platform, shutil, subprocess, sys
from pathlib import Path
ROOT = Path(__file__).resolve().parents[1]
APP_NODE = Path('/Applications/ChatGPT.app/Contents/Resources/cua_node/bin/node')

def run(argv):
    return subprocess.run(argv, text=True, capture_output=True, timeout=30)

def commands(root, home, component):
    out = [['claude', 'plugin', 'marketplace', 'add', str(root)]]
    if component in ('both', 'computer-use'):
        out += [['claude', 'mcp', 'add', '--scope', 'user', 'codex-cu', '--', str(APP_NODE), str(home / '.claude/mcp/codex-cu/launch.mjs')],
                ['claude', 'plugin', 'install', 'codex-computer-use@xais-mods-computer-use', '--scope', 'user']]
    if component in ('both', 'threads'):
        out += [['claude', 'plugin', 'install', 'threads@xais-mods-computer-use', '--scope', 'user']]
    return out

def check(home, component):
    errors = []
    if not shutil.which('claude'):
        return ['La CLI Claude Code est absente. Installez-la et connectez-vous avant de continuer.']
    result = run(['claude', 'plugin', '--help'])
    if result.returncode or 'test' not in result.stdout:
        errors.append('Cette CLI Claude ne propose pas la commande de test des mods. Vérifiez que votre version prend en charge les mods.')
    if component in ('both', 'threads'):
        if not shutil.which('tmux'): errors.append('tmux est absent. Sur un Mac avec Homebrew : brew install tmux')
        auth = run(['claude', 'auth', 'status'])
        try: logged = json.loads(auth.stdout).get('loggedIn') is True
        except ValueError: logged = False
        if not logged: errors.append('La connexion de Claude dans le terminal n’est pas confirmée. Lancez : claude auth login')
    if component in ('both', 'computer-use'):
        if platform.system() != 'Darwin': errors.append('Le pilotage de l’ordinateur (Computer Use) nécessite macOS.')
        if not APP_NODE.is_file(): errors.append('Environnement Node de ChatGPT pour le pilotage de l’ordinateur introuvable. Installez ou ouvrez l’app Mac prise en charge et activez le pilotage de l’ordinateur.')
        root = home / '.codex/plugins/cache/openai-bundled/unified-computer-use'
        configs = list(root.glob('*/.mcp.json')) if root.exists() else []
        if not configs: errors.append('Aucune configuration trouvée pour le plugin Codex de pilotage de l’ordinateur. Configurez d’abord le pilotage de l’ordinateur dans l’app ChatGPT/Codex.')
    return errors

def copy_bridge(root, home):
    dst = home / '.claude/mcp/codex-cu'
    if dst.exists(): raise FileExistsError('Un pont existe déjà. Rien n’a été écrasé. Consultez docs/INSTALL.md pour la migration.')
    dst.mkdir(parents=True, mode=0o700)
    for name in ['launch.mjs', 'daemon.mjs']: shutil.copy2(root / 'bridge' / name, dst / name)
    (dst / 'always-allowed.json').write_text(json.dumps({'apps': [], 'autoApproveAll': False}, indent=2) + '\n')
    os.chmod(dst / 'always-allowed.json', 0o600)

def main():
    ap = argparse.ArgumentParser(description=__doc__, add_help=False)
    ap.add_argument('-h', '--help', action='help', help='Afficher cette aide et quitter.')
    ap.add_argument('--component', choices=['both', 'computer-use', 'threads'], default='both')
    ap.add_argument('--apply', action='store_true', help='Installer après les vérifications. Sans cette option, lecture seule.')
    args = ap.parse_args(); home = Path.home()
    errors = check(home, args.component)
    print('Vérification des prérequis en lecture seule' if not args.apply else 'Vérifications avant installation')
    for error in errors: print('À CORRIGER :', error)
    for cmd in commands(ROOT, home, args.component): print('Commande prévue :', ' '.join(cmd))
    print('Équipe de sessions (Threads) garde le réglage bypassPermissions par défaut, celui de la vidéo. Pour le premier essai, utilisez uniquement un projet de test de confiance ; /threads mode default change ce réglage.')
    if errors: return 1
    if not args.apply:
        print('Vérification des prérequis réussie. Ce n’est pas un test réel d’app ni de session. Relancez avec --apply pour installer.'); return 0
    # Refuse to mix this package into an existing working bridge or duplicate plugin install.
    installed = run(['claude', 'plugin', 'list', '--json'])
    if installed.returncode: print('Impossible d’inspecter les plugins installés ; arrêt avant toute écriture.'); return 1
    try:
        entries = json.loads(installed.stdout)
        if not isinstance(entries, list): raise ValueError()
    except ValueError: print('Format inattendu de la liste des plugins ; arrêt avant toute écriture.'); return 1
    wanted = {'threads'} if args.component == 'threads' else {'codex-computer-use'} if args.component == 'computer-use' else {'threads','codex-computer-use'}
    if any(str(e.get('id', e.get('name',''))).split('@')[0] in wanted for e in entries):
        print('Un mod sélectionné est déjà installé. Rien n’a changé. Consultez docs/INSTALL.md.'); return 1
    if args.component in ('both','computer-use'):
        if (home / '.claude/mcp/codex-cu').exists():
            print('Un pont existe déjà. Rien n’a changé. Consultez docs/INSTALL.md.'); return 1
        existing = run(['claude','mcp','get','codex-cu'])
        if existing.returncode == 0:
            print('Un enregistrement MCP codex-cu existe déjà. Rien n’a changé. Consultez docs/INSTALL.md.'); return 1
        copy_bridge(ROOT, home)
    for cmd in commands(ROOT, home, args.component):
        result = subprocess.run(cmd)
        if result.returncode:
            print('Arrêt à la commande ci-dessus. Les étapes précédentes ont pu aboutir ; consultez docs/INSTALL.md.'); return result.returncode
    print('Installation terminée. Gardez ce dossier en place. Ouvrez une nouvelle session Claude Code, puis suivez docs/DEMO.md.')
    return 0
if __name__ == '__main__': sys.exit(main())
