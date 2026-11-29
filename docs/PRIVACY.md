# Confidentialité et permissions

## Ce que le téléchargement ne contient pas

Aucune donnée de connexion, clé d'API, cookie, chemin personnel, autorisation d'app enregistrée, transcription de session, registre de fils, journal d'exécution ni capture d'écran du bureau n'a été exporté. Seule une liste explicite de fichiers de code, de prompts et de tests a été copiée depuis l'installation de travail. Le dépôt contient des illustrations conceptuelles, pas de captures d'écran du compte de son auteur.

## Ce qui se passe sur votre ordinateur

Le mod Pilotage de l'ordinateur (Computer Use) peut lire le contenu d'accessibilité visible d'une app, y compris ce que vous ne lui avez pas demandé de citer. Commencez avec des apps vierges. Le mod communique avec le pont par un socket Unix local, et le pont communique avec le moteur installé par des tubes locaux. Cela ne veut pas dire que toute la tâche d'IA se déroule hors ligne : Claude et les services connectés fonctionnent selon leurs conditions habituelles de traitement des données.

Les réglages neufs du pont contiennent `apps: []` et `autoApproveAll: false`. « Cette session », « Toujours autoriser » et « Refuser » sont trois choix distincts. `/codex-cu auto on` étend l'accès à toutes les apps ; la démo n'en a pas besoin. Désactivez-le avec `/codex-cu auto off`. Effacer les apps enregistrées ne désactive pas pour autant l'autorisation automatique.

Le mod Équipe de sessions (Threads) conserve son registre et ses événements dans `~/.claude/threads/`, les fiches de plan dans son dossier `plans/` et les notes de passation dans le projet de travail. Claude tient aussi ses journaux de session habituels. Ne les commitez pas dans un projet partagé.

La configuration d'Équipe de sessions montrée dans la vidéo utilise `bypassPermissions` pour les nouvelles sessions. Ce mode peut lancer des outils sans s'arrêter aux demandes de permission normales. Utilisez un projet jetable, ou passez à `/threads mode default` avant de créer des fils. Les worktrees séparent les fichiers mais ne constituent pas un bac à sable de sécurité.

Le kit n'emprunte aucun identifiant, ne modifie pas les fichiers de l'application de bureau Claude et ne tape rien par script dans sa fenêtre. Le mécanisme d'orientation de secours tape dans le terminal tmux du fil lui-même. Les restrictions imposées par les fournisseurs continuent de s'appliquer.
