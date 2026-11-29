---
name: native-threads
description: Crée et lance des fils sous forme de chats natifs de l'application de bureau Claude (sessions locales dans la barre latérale), chacun sur son modèle, puis donne-leur un titre, regroupe-les, oriente-les, surveille-les et attends-les avec les outils de session de l'application. À utiliser dans l'onglet Code de l'application de bureau Claude quand l'utilisateur veut de « vrais chats », des « fils natifs », des « fils dans la barre latérale », ou une conversation principale à la manière de Codex qui lance et supervise des chats. Pour des fils d'arrière-plan entièrement automatiques, utilise plutôt threads_create du mod threads.
---

# Fils natifs dans l'application de bureau Claude

Cette compétence reproduit les outils de fils de Codex avec les outils de session de l'application de bureau. Elle a besoin des outils mcp__ccd_session_mgmt__* et mcp__ccd_sidebar__*, que seules les sessions Code de bureau possèdent. Charge-les d'abord avec ToolSearch.

## Créer (un appui sur Entrée par chat)

1. Pour chaque fil, ouvre un nouveau chat natif avec son dossier et un message de préparation peu coûteux, un à la fois (l'application n'affiche qu'un écran de nouveau chat à la fois) :
   `open "claude://code/new?folder=<url-encoded absolute path>&q=<url-encoded text>"` via Bash (construis l'URL avec python urllib.parse.urlencode). Utilise `q` = `Préparation du fil <title>. Réponds uniquement : prêt`.
2. Dis à l'utilisateur, en une ligne, d'appuyer sur Entrée dans le nouveau chat. Attends qu'il l'ait fait, puis ouvre le lien suivant.
3. Retrouve le nouveau chat : `list_sessions` (du plus récent au plus ancien), compare le dossier de travail et la date, puis prends son identifiant `local_...`.

## Configurer

- `set_session_title` avec `Thread | <title>` (ou `Thread | <plan> | NN <phase>` pour les phases de plan).
- `set_session_model` avec un identifiant du sélecteur (en cas d'erreur, l'outil liste les identifiants valides, par exemple `claude-haiku-4-5-20251001`, `claude-sonnet-5-5`, `claude-opus-5-5`), et `set_session_effort` si besoin. Les deux s'appliquent à partir du tour suivant du chat : c'est pour cela que le message de préparation vient d'abord.
- `create_group` une seule fois (réutilise un groupe existant de `list_groups`, par exemple `Threads` ou `<plan> Build`) et `move_sessions` pour y placer les nouveaux chats.

## Lancer, surveiller, orienter, attendre

- Donne la tâche avec `send_message` (cela démarre un tour dans ce chat). Indique le rôle, le dossier, le livrable exact et, pour les phases de plan, le chemin exact de la note de passation à lire d'abord et celui de la note à écrire à la fin.
- Surveille avec `list_events` (limite de 10 à 20). Pour attendre, interroge `get_session` jusqu'à ce que `isRunning` soit false, au plus toutes les 10 secondes, avec un délai global.
- Oriente avec `send_message` (le message arrive comme venant de ce chat, même en pleine tâche).
- Plans séquentiels : quand une phase se termine, vérifie sa note de passation et son critère d'acceptation, puis crée le chat de la phase suivante et envoie-lui le chemin de la note. Garde au plus 3 chats actifs à la fois.

## Limites

- L'appui sur Entrée est obligatoire pour chaque chat : le lien de nouveau chat remplit le message, mais rien ne l'envoie, et Claude ne doit pas simuler de frappes dans la fenêtre de Claude.
- Les chats lancés par « Run now » d'une tâche planifiée ne peuvent être ni orientés ni regroupés. Ne les utilise pas comme fils.
- `open_session_in` ne fonctionne que sur les chats lancés par cette session avec start_session, qui est bloqué sur ce compte ; dis plutôt à l'utilisateur de cliquer sur le chat dans la barre latérale.
