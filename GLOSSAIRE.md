# Glossaire et règles de rédaction

Ce glossaire fixe le vocabulaire et les règles de rédaction du kit Computer Use XAIS. Il reprend celui du kit de mods XAIS. Tout nouveau texte les reprend tels quels.

## Noms des mods

Le nom anglais figure entre parenthèses à la première mention dans chaque document. Les identifiants techniques (`codex-computer-use`, `threads`) et les commandes (`/codex-cu`, `/threads`) restent en anglais.

| Anglais | Français |
|---|---|
| Computer Use | Pilotage de l'ordinateur |
| Threads | Équipe de sessions |

## Termes de Claude Code

| Anglais | Français |
|---|---|
| Mod / plugin | Mod / plugin : un mod est le changement voulu ; un plugin est le paquet qui l'apporte dans Claude Code |
| Marketplace | Marketplace, comme dans la commande |
| Hook | Hook |
| Scope : user / project / local | Portée : utilisateur / projet / locale (`--scope` inchangé) |
| Slash command | Commande slash |
| Subagent | Sous-agent |
| Turn | Tour (de conversation) |
| Fresh session | Nouvelle session |
| Temporary session, try | Session temporaire, essai |
| Message box | Zone de saisie |
| Pane, side panel | Panneau, panneau latéral |
| Host / host APIs | Hôte / API de l'hôte |
| Surface | Interface (terminal, application de bureau) |
| Desktop app | Application de bureau |
| Event | Événement |
| Context window / fullness | Fenêtre de contexte / remplissage |
| Compact | Compacter, compactage |
| Transcript | Transcription |
| Token | Token |
| Install / disable / uninstall / unload | Installer / désactiver / désinstaller / décharger |
| Folder-trust prompt | Demande de confiance du dossier |
| Helper (subagent work) | Tâche annexe |
| Helper scripts | Scripts utilitaires |
| Route (verb) | Aiguiller |
| Handoff / resume | Passation / reprise |
| Timeline / lane | Frise chronologique / couloir (Gantt reste tel quel) |
| Treemap | Carte arborescente (treemap) |
| Receipt / bookmark / tray / skin | Reçu / signet / bac / thème |
| Chip | Pastille |
| Toast | Notification |
| Fork (of the conversation) | Copie de la conversation |
| Mock UI test | Test d'interface simulée |
| Cost | Coût, en dollars US : l'API est facturée en USD |
| Skill (Claude Code) | Compétence |
| Subscription | Abonnement |
| Push (Git) | Pousser |

## Termes de ces deux mods

| Anglais | Français |
|---|---|
| Thread | Fil |
| Session thread / inline thread | Fil de session / fil intégré |
| Lead chat, lead | Conversation principale |
| Worker, helper (Threads) | Fil, ou session auxiliaire quand il faut préciser |
| Report | Rapport |
| Steer | Orienter |
| Plan / phase / gate | Plan / phase / validation d'étape |
| Handoff note | Note de passation |
| Worktree | Worktree (copie séparée du projet) |
| Pin | Épingler |
| Bridge | Pont |
| Daemon | Démon |
| App approval | Autorisation d'app |
| Allow / Always allow / Deny | Autoriser / Toujours autoriser / Refuser |
| Auto-approve | Autorisation automatique |
| App lease | Réservation d'app |
| Route | Aiguiller, voie |
| Remote Control | Remote Control |
| Band | Bandeau |
| Controls (computer use) | Outils de pilotage |
| Runtime (computer use) | Moteur ; environnement d'exécution pour Node |

Les statuts techniques (`needs-you`, `held-message`, `working`…) restent en anglais : ce sont des identifiants.

## Termes du kit

| Anglais | Français |
|---|---|
| Creation prompt | Prompt de création |
| Build specification, spec | Cahier des charges |
| Demo prompt | Prompt de démonstration |
| Acceptance checks | Critères d'acceptation |
| Failure cases | Cas d'échec |
| Off switch | Moyen de désactivation |
| Viewer guide | Guide HTML (visionneuse) |
| Release | Publication (« version » reste réservé au numéro de version) |

## Titres répétés dans les guides

| Anglais | Français |
|---|---|
| What it does | Ce qu'il fait |
| Install once | Installer |
| All your projects / This project (terminal) | Tous vos projets / Ce projet (terminal) |
| Try only this terminal session | Essayer dans cette seule session |
| Use it in Claude Code chat | L'utiliser dans Claude Code |
| Can I use plain English? | Puis-je le piloter en langage courant ? |
| Turn it off | Le désactiver |
| Know the limits | Limites |
| Create your own version | Créer votre version |
| Your first win | Premier résultat |
| Build your own | Créez le vôtre |
| Keep learning | Pour aller plus loin |

## Restent en anglais

- Les commandes, les identifiants (`threads`, `xais-mods-computer-use`), les commandes slash et leurs arguments (`/threads cap 4`), les noms de fichiers et de dossiers.
- Les noms de produits et d'apps : Claude Code, Claude Desktop, Terminal, Finder, Git, Bash, Python, tmux, Codex, ChatGPT, Calculator, TextEdit.
- Le code du projet d'exemple et ses données fictives.
- Les arguments des commandes slash (`on`, `off`, `status`…) et les noms des outils enregistrés.
- Les termes devenus courants en français : prompt, chat, build, checklist.

## Calques à éviter

| Anglais | À éviter | Écrire plutôt |
|---|---|---|
| Claim | revendiquer, revendication | affirmer, annoncer, prétendre |
| Persist | persister | être conservé, survivre au rechargement |
| Exercise (a path) | exercer | passer par, tester |
| Meaningful | conséquent | pertinent, significatif |
| Invite (an example) | inviter | demander |
| Point to | pointer | montrer, désigner |
| Demonstrate | démontrer | faire la démonstration, lancer l'exemple |
| Label it as | étiqueter | annoncer comme, marquer comme |
| Review (design, skill) | revue | relecture |
| Upload (Git push) | téléverser | pousser |
| Support (a feature) | supporter | prendre en charge, gérer, accepter |
| Address (an issue) | adresser | traiter, régler |
| Eventually | éventuellement | à terme, finalement |
| Actually | actuellement | en réalité, vraiment |
| Honest (limits) | honnête | franc, sans détour, ou rien |
| Run (a mod, a check) | exécuter, courir | lancer, tourner |
| Expose (a tool) | exposer | proposer, rendre disponible |
| Capture | capturer | enregistrer, relever |
| Surface (verb) | faire surface | afficher, faire remonter |

## Règles de style

- **Docs** : vouvoiement (« Ouvrez », « Lancez »).
- **Prompts adressés à Claude** : tutoiement (« Construis un plugin… »).
- **Guillemets français** « » avec espaces insécables pour citer un libellé d'écran.
- **Apostrophe typographique** ’ dans les textes affichés par les mods. L'apostrophe droite est acceptée dans les docs.
- **Formats français** : jour avant le mois (« 2 octobre 2026 »), « 30 min », « 390 px ».
- **Blocs de code** : identiques à l'original, sauf les prompts de démonstration, traduits.
