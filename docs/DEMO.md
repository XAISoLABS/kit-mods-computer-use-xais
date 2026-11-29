# Essayer les démos

Commencez avec des fenêtres vierges et un projet jetable. Les critères d'acceptation qui suivent sont à passer sur votre propre installation ; ils ne promettent pas que l'installation fonctionnera sur toutes les machines.

## Pilotage de l'ordinateur (Computer Use) : la démo d'ouverture

1. Ouvrez une nouvelle session Claude après l'installation.
2. Lancez `/codex-cu on`, puis `/codex-cu status`.
3. Collez [computer-use-demo.txt](../prompts/computer-use-demo.txt).
4. Autorisez Calculator et TextEdit quand la demande apparaît.

L'essai est réussi si Calculator calcule sous vos yeux **149 × 12 = 1788**, si un nouveau document TextEdit contient les montants mensuel et annuel, et si le titre est en gras et lisible. Gardez visible le véritable appel d'outil pour confirmer que le pont est bien utilisé. La vidéo finale montre cette tâche ; le kit téléchargé doit quand même passer un nouvel essai réel sur votre machine.

Ne remplacez pas les actions dans les apps par une écriture de fichier, Terminal ou un appel d'API. Si une action échoue, suivez le guide de dépannage plutôt que d'accorder toutes les permissions automatiquement.

## Équipe de sessions (Threads) : deux fils, un seul endroit pour les réponses

1. Ouvrez Claude Code dans `examples/subscription-demo/`. Acceptez vous-même la demande de confiance du dossier.
2. Lancez `/threads setup`. Réglez d'abord tout problème de connexion ou de tmux.
3. Choisissez votre mode de permission. Le code source conserve `bypassPermissions` ; `/threads mode default` rétablit les demandes normales pour les nouveaux fils.
4. Collez [threads-demo.txt](../prompts/threads-demo.txt).
5. Vérifiez que deux vraies sessions démarrent sur les modèles demandés. Un repli sur des fils intégrés ne prouve pas l'existence de deux sessions indépendantes.
6. Pendant que Relecteur travaille, collez [threads-steer.txt](../prompts/threads-steer.txt).
7. Attendez que les deux réponses complètes reviennent dans la conversation principale. Vérifiez que Relecteur a suivi la correction.

Ce petit projet d'exemple contient volontairement un écart entre le code et la documentation, que les fils doivent trouver. Ce n'est pas un banc d'essai. Il n'y a rien à installer, aucun fichier à écrire et aucun site à contacter.

Si les deux fils terminent trop vite pour montrer une correction, recommencez avec un projet d'exemple public plus gros. N'affirmez pas que la correction a marché si le fil ne l'a pas réellement reçue et suivie.

## Facultatif : un plan avec passation

Partez d'une copie neuve du projet d'exemple, puis collez [threads-plan.txt](../prompts/threads-plan.txt). Ce prompt-ci modifie des fichiers. Examinez le plan avant de valider son étape de construction. Vérifiez que le fil suivant lit la note de passation et que le dernier vérificateur rapporte les résultats réels.

## Ce qu'il faut noter

Notez les versions de Claude et des apps, la date, les modèles demandés et observés, le résultat visible, les choix de permission et tout échec. Évitez d'y faire figurer les informations de votre compte. Ne présentez jamais un schéma animé comme l'enregistrement d'un test réussi.
