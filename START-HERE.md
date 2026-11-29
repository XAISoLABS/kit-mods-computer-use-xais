# Commencer ici

Vous disposez des deux mods de la vidéo, Pilotage de l'ordinateur (Computer Use) et Équipe de sessions (Threads), du pont local de pilotage, des prompts de création complets et des prompts de démonstration.

1. **Comprendre le résultat :** ouvrez README.md. Pour une analyse visuelle des prompts (en anglais), consultez https://two-mods-build-prompts.markkashef.chatgpt.site/.
2. **Vérifier votre installation :** lisez docs/INSTALL.md. Lancez `python3 scripts/setup.py` depuis ce dossier. Sans `--apply`, le script n'installe rien.
3. **Essayer une petite tâche :** après l'installation, ouvrez une nouvelle session Claude Code et utilisez prompts/computer-use-demo.txt ou prompts/threads-demo.txt.
4. **Vous l'approprier :** utilisez prompts/computer-use-build.txt ou prompts/threads-build.txt. Donnez à Claude un changement précis et demandez-lui de tester chaque étape.

Pour lire sans rien installer : docs/HOW-IT-WORKS.md et les deux prompts de création.

Il vous faut un Claude Code compatible, qui prend en charge les mods. Le mod Pilotage de l'ordinateur exige aussi un Mac où le pilotage de l'ordinateur de Codex est déjà configuré. Le moteur propriétaire, les comptes et les abonnements ne sont pas fournis.

Le mod Pilotage de l'ordinateur démarre avec les autorisations d'app activées. Le mod Équipe de sessions conserve le réglage par défaut de la vidéo, qui contourne les permissions (`bypassPermissions`) ; lancez `/threads mode default` avant de démarrer des fils si vous voulez les demandes de permission normales. Voir docs/PRIVACY.md.

Le code source repose sur l'instantané fonctionnel du mod de pilotage 0.5.0 et d'Équipe de sessions 0.5.3, avec des changements d'empaquetage documentés. Lisez docs/VERIFICATION.md pour savoir exactement ce qui a été testé.
