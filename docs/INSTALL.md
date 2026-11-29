# Installer les mods

## Gardez ce dossier à un emplacement permanent

Décompressez le ZIP ou clonez le dépôt. Ouvrez Terminal à sa racine, là où se trouvent README.md et scripts/. La marketplace est enregistrée depuis ce dossier local : ne le supprimez pas et ne le déplacez pas ensuite.

L'API des mods installée doit prendre en charge `claude-code`, les modules de hooks et `claude plugin test`. Le kit a été contrôlé avec Claude Code 2.1.319 sur macOS. Si votre version n'a pas l'API des mods, arrêtez-vous et cherchez la version prise en charge par votre fournisseur ; n'essayez pas de recréer son API privée avec npm.

Pour Équipe de sessions (Threads), installez tmux si besoin (`brew install tmux` sur un Mac avec Homebrew), puis lancez `claude auth login`. Ouvrez une fois Claude Code dans le dossier du projet et acceptez la demande habituelle de confiance du dossier. Votre compte doit aussi avoir accès à Remote Control et à la barre latérale.

Pour Pilotage de l'ordinateur (Computer Use), configurez d'abord le pilotage de l'ordinateur de Codex dans l'application ChatGPT pour Mac. Emplacements attendus :

- `/Applications/ChatGPT.app/Contents/Resources/cua_node/bin/node`
- `~/.codex/plugins/cache/openai-bundled/unified-computer-use/<version>/.mcp.json`

Le lanceur lit votre configuration installée. Il ne la copie pas dans le kit et n'installe pas le moteur propriétaire.

## Contrôler d'abord

```bash
python3 scripts/setup.py
```

Pour contrôler un seul mod :

```bash
python3 scripts/setup.py --component threads
python3 scripts/setup.py --component computer-use
```

Le contrôle signale les prérequis manquants. S'il réussit, ces prérequis ont été trouvés, mais le parcours complet sur le bureau n'a pas été testé pour autant.

## Installer

Lisez les commandes affichées par le contrôle. Puis :

```bash
python3 scripts/setup.py --apply
```

Ajoutez `--component threads` ou `--component computer-use` pour n'en installer qu'un.

Le script enregistre ce dossier comme marketplace `xais-mods-computer-use` et installe le ou les plugins choisis en portée utilisateur. Pour Pilotage de l'ordinateur, il copie uniquement `launch.mjs` et `daemon.mjs` dans `~/.claude/mcp/codex-cu/`, crée des autorisations d'app vides avec l'autorisation automatique désactivée, et enregistre la connexion MCP `codex-cu`. Le mod s'appelle `codex-computer-use` pour que les deux noms n'entrent pas en conflit.

Ouvrez une nouvelle session Claude Code. Lancez `/codex-cu status`, `/threads setup` ou les deux. Suivez ensuite [DEMO.md](DEMO.md).

## Installations existantes et échecs partiels

Le script d'installation refuse d'écraser un pont existant et d'installer deux fois un mod choisi. Il ne migre pas automatiquement votre installation `my-mods` actuelle. Gardez votre copie qui fonctionne, sauf si vous voulez vraiment la remplacer.

Pour migrer : fermez les fils en cours, sauvegardez **en privé** le code source de votre mod et votre pont, et notez votre marketplace et vos versions de plugins actuelles. Utilisez les commandes de plugin de Claude pour désinstaller l'ancien plugin. Déplacez l'ancien dossier du pont vers une sauvegarde privée, retirez l'ancienne connexion MCP `codex-cu` avec `claude mcp remove codex-cu --scope user`, puis lancez le script d'installation. Ne mettez ni la sauvegarde, ni les journaux, ni les autorisations dans ce dépôt. Rouvrez ensuite Claude.

Si une commande d'installation échoue en cours de route, lisez la dernière commande affichée. Les enregistrements et les copies de fichiers déjà faits peuvent subsister. Consultez `claude plugin list` et `claude mcp get codex-cu` avant de réessayer ; ne relancez pas l'installation à répétition sans savoir où elle en est. Le script s'arrête volontairement plutôt que de remplacer l'existant.

## Mettre à jour

Gardez vos modifications de code dans ce dépôt local. Augmentez la version du plugin concerné dans son `.claude-plugin/plugin.json`, puis lancez :

```bash
claude plugin update threads@xais-mods-computer-use
claude plugin update codex-computer-use@xais-mods-computer-use
```

Ne mettez à jour que le plugin modifié, puis ouvrez une nouvelle session. Les fichiers du pont sont à part : mettre à jour le plugin ne met pas à jour `~/.claude/mcp/codex-cu/`. Arrêtez tout travail de pilotage avant de remplacer ces fichiers. N'écrasez jamais votre fichier d'autorisations avec celui de quelqu'un d'autre.

## Désinstaller

Terminez ou fermez d'abord les fils depuis le panneau d'Équipe de sessions. Dans Claude, lancez `/codex-cu off`. Puis :

```bash
claude plugin uninstall threads@xais-mods-computer-use
claude plugin uninstall codex-computer-use@xais-mods-computer-use
claude mcp remove codex-cu --scope user
```

N'utilisez que les commandes des composants que vous avez installés. Redémarrez Claude. Le pont s'arrête après une période d'inactivité. Vous pouvez ensuite retirer les fichiers locaux du pont, devenus inutiles. Le registre et l'historique des plans d'Équipe de sessions se trouvent dans `~/.claude/threads/` ; gardez-les ou supprimez-les en connaissance de cause. Désinstaller un plugin ne revient pas à demander la suppression de vos projets ou de vos notes de passation.
