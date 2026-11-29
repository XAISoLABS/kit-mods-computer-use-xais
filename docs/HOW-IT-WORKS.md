# Comment fonctionnent les deux mods

## Pilotage de l'ordinateur (Computer Use) : Claude décide, Codex manipule les apps

Vous demandez à Claude de calculer un coût annuel et de le reporter dans un document. Claude choisit les actions. Le mod les envoie aux outils de pilotage livrés avec l'application ChatGPT pour Mac. Ces outils cliquent et tapent. Claude lit ce qui a changé et décide de la suite.

Ces outils locaux parlent **MCP**, une norme qui permet à une application d'IA d'appeler un outil extérieur. Ce kit se connecte au serveur installé en local. Il ne contient pas le moteur d'OpenAI et ne lance pas de modèle de raisonnement Codex séparé.

Trois pièces rendent la connexion utilisable :

1. **Le lanceur démarre le pilotage.** Il lit les réglages de pilotage installés les plus récents et démarre le programme configuré. Cela évite un dossier de version figé, mais de futurs changements peuvent quand même casser la compatibilité.
2. **Le démon garde la conversation ouverte.** Il tourne en arrière-plan, transporte les requêtes d'outils et répond aux demandes d'autorisation d'app d'après vos choix. Chaque appelant côté Claude a sa propre connexion. Le démon empêche aussi les appelants de se disputer une même app tant qu'une réservation est active.
3. **Le mod intègre tout cela à Claude.** Il ajoute l'outil appelable, le panneau d'autorisation et les commandes `/codex-cu`. Quand il est actif, il bloque la voie de pilotage intégrée à Claude. Les API dédiées, les outils en ligne de commande et les outils de navigateur restent disponibles.

La première demande pour une app peut vous proposer de l'autoriser pour cette session, de l'autoriser toujours ou de la refuser. Les choix enregistrés restent sur votre machine. L'autorisation automatique est une option à part, désactivée sur une nouvelle installation. Le pont n'a pas à contourner un refus de permission normal.

## Équipe de sessions (Threads) : une conversation organise des sessions séparées

Un fil est ici une vraie session Claude Code, avec une mission, un modèle et sa propre conversation. Il ne faut pas le confondre avec le démon de connexion décrit plus haut.

- **Démarrer :** le mod lance la commande de terminal de Claude avec un modèle, un titre et une tâche.
- **Maintenir :** `tmux` garde la session de terminal en arrière-plan, sans ouvrir de nouvelle fenêtre.
- **Suivre :** le mod contrôle les enregistrements de progression de la session et l'état du terminal.
- **Orienter :** la conversation principale envoie un message au fil. Si besoin, elle peut taper dans ce terminal d'arrière-plan.
- **Récupérer :** la réponse finale revient dans la conversation principale et apparaît dans le panneau.

Remote Control peut rendre ces sessions accessibles dans l'application de bureau. La voie automatique est CLI + tmux ; la compétence facultative `native-threads` décrit une autre voie, qui exige les outils natifs de l'application et un démarrage manuel. Aucune des deux ne fait apparaître de fonctions indisponibles sur votre compte.

Un plan est une suite de fils lancés l'un après l'autre, chacun laissant une note au suivant. Un worktree est une copie séparée d'un projet Git sur une autre branche. Il isole les modifications simultanées ; il ne garantit pas une fusion sans conflit plus tard.

## Outils de construction et outils de pilotage

Pendant la construction d'un mod, Claude lit des fichiers, écrit du code et lance des tests. Une fois le mod installé, il met ses propres outils à la disposition de la conversation. Le prompt de démonstration exige explicitement de vraies actions dans les apps, pour qu'un script qui écrit un fichier texte ne puisse pas se faire passer pour le parcours Calculator/TextEdit de la démo.
