# Vérification · 7 novembre 2026

Hôte de test : macOS, Claude Code CLI 2.1.319. Publication : 0.6.0, édition française XAIS.

## Contrôles automatiques

| Contrôle | Résultat | Ce que cela prouve |
| :--- | :--- | :--- |
| `claude plugin test plugins/threads` | 102 tests réussis | Comportement simulé des sessions, rapports, plans, worktrees, panneau et commandes |
| `claude plugin test plugins/codex-computer-use` | 7 tests réussis | Aiguillage simulé, panneau d'autorisation, identité de l'appelant et cycle de vie |
| `python3 -m unittest discover -s tests` | 4 tests réussis | Autorisations vides, fichiers existants préservés, chemins avec espaces, choix des composants |
| `node --test tests/bridge.test.mjs` | 3 tests réussis | Vrai démon face à un faux processus MCP : état de session, réinitialisation, autorisations, réservations d'app |
| `claude plugin validate` sur la marketplace et les deux plugins | Réussi | Manifestes et déclarations de hooks acceptés par le Claude Code installé |
| `python3 scripts/setup.py` | Code 1, attendu | Seul `tmux` manque sur la machine de test ; le script n'a rien installé |

Ce sont des contrôles de développement, avec des événements simulés. Ils ne prouvent pas qu'une installation neuve fonctionne de bout en bout. `scripts/setup.py --apply` n'a pas été lancé.

## Changements par rapport à l'instantané d'origine

- Documentation, prompts et textes affichés par les mods traduits en français.
- Marketplace renommée `xais-mods-computer-use`, plugins en version 0.6.0.
- Couverture aux couleurs XAIS. Le PDF de démarrage rapide est retiré en attendant sa version française.
- Test `activity by agentId` d'Équipe de sessions (Threads) : il échouait sous 2.1.319, car le banc de test lance désormais `tool.check` lui-même. Seule la partie simulée du test a changé ; le code du plugin n'est pas concerné. Le test passe au rouge quand on casse la gestion des demandes de permission.
- Une assertion ajoutée au test des worktrees, pour couvrir une comparaison de texte traduite.
- Comportement inchangé : Équipe de sessions garde `bypassPermissions` par défaut, et Pilotage de l'ordinateur (Computer Use) démarre sans app autorisée, avec l'autorisation automatique désactivée.

## Limites restantes

- Aucun essai réel : ni pilotage d'une vraie app, ni vraie session de fil, ni panneau d'autorisation affiché en conditions réelles. La démo Calculator/TextEdit n'a pas été rejouée.
- Aucun essai de l'édition française avec un modèle : certains retours d'outils lus par Claude sont en français, alors que les consignes qui les décrivent restent en anglais.
- La question `Allow Codex computer use to use … ?` reste en anglais dans le panneau, car Équipe de sessions la lit à l'écran pour repérer un fil en attente. Les raccourcis `a`, `l` et `d` restent aussi les mêmes.
- Les statuts techniques (`working`, `needs-you`…) restent en anglais, ainsi que le préfixe `Thread | ` des titres, utilisé pour reconnaître les sessions.
- Les consignes destinées au modèle et les textes fournis par Claude Code ou Codex restent en anglais.
- Le moteur de pilotage n'est pas inclus, et une mise à jour de l'app ChatGPT ou de l'API des mods peut casser le pont.
