<p align="center"><img src="assets/cover.jpg" alt="Kit Computer Use XAIS : Pilotage de l'ordinateur et Équipe de sessions pour Claude Code, code source, prompts de création et guide d'installation" width="100%"></p>

# Deux mods pour Claude Code

**Laissez Claude se servir du pilotage de l'ordinateur de Codex. Donnez à une seule conversation une équipe de vraies sessions Claude.**

Voici le code source des deux mods de la vidéo : Pilotage de l'ordinateur (Computer Use) et Équipe de sessions (Threads). Reprenez les pièces qui fonctionnent, comprenez comment elles s'assemblent et adaptez-les à votre installation. Les prompts de création complets sont inclus : vous pouvez aussi demander à Claude de les reconstruire ou de les enrichir.

[Commencer ici](START-HERE.md) · [Installer](docs/INSTALL.md) · [Essayer les démos](docs/DEMO.md) · [Comment ça marche](docs/HOW-IT-WORKS.md) · [Dépannage](docs/TROUBLESHOOTING.md)

| Pilotage de l'ordinateur | Équipe de sessions |
| :--- | :--- |
| Claude décide quoi faire. Les outils locaux de Codex cliquent et tapent dans vos apps Mac. | Votre conversation principale lance des sessions Claude séparées, sur les modèles de votre choix. |
| Panneau d'autorisation par app, choix enregistrés, commande de marche et d'arrêt. | État en direct, messages, réponses récupérées, plans séquentiels et copies séparées du projet. |
| Commencez par Calculator → TextEdit. | Commencez par deux fils en lecture seule dans un projet d'essai. |
| [Prompt de création](prompts/computer-use-build.txt) · [Code source](plugins/codex-computer-use) | [Prompt de création](prompts/threads-build.txt) · [Code source](plugins/threads) |

## Choisissez votre point de départ

**Je veux comprendre.** Lisez [Comment ça marche](docs/HOW-IT-WORKS.md). Aucune installation n'est nécessaire. L'[analyse interactive des prompts](https://two-mods-build-prompts.markkashef.chatgpt.site/) (en anglais) permet aussi d'explorer les prompts de création.

**Je veux les mods tels quels.** Vérifiez les prérequis ci-dessous, téléchargez ou clonez ce dépôt, puis suivez [Installer](docs/INSTALL.md). Le script d'installation fourni vérifie votre machine avant de changer quoi que ce soit.

**Je veux construire ma version.** Donnez à Claude l'un des [prompts complets](prompts/). Demandez-lui d'inspecter les outils que votre installation fournit réellement, de construire pièce par pièce et de montrer chaque test. Ces prompts résument les leçons de plusieurs itérations ; ils ne garantissent pas un résultat du premier coup.

## Avant d'installer

Il s'agit d'une **intégration non officielle et expérimentale**, tirée d'un instantané du **5 octobre 2026**. Elle exige un Claude Code qui prend en charge les mods, y compris l'API de hooks `claude-code`. Une installation de plugin ordinaire, sans cette API, ne suffit pas.

- **Les deux mods :** un Claude Code où les mods fonctionnent. Les tests locaux ont été lancés avec la CLI **2.1.319**.
- **Pilotage de l'ordinateur :** macOS, l'application ChatGPT pour Mac à son emplacement habituel, et le pilotage de l'ordinateur de Codex déjà configuré en local. Le moteur propriétaire de pilotage **n'est pas inclus**.
- **Équipe de sessions :** `tmux`, une session Claude connectée dans le terminal et un dossier de travail approuvé. L'accès depuis la barre latérale de l'application de bureau dépend de la disponibilité de Remote Control pour votre compte.
- **Script d'installation :** Python 3. Le pont de pilotage utilise l'environnement Node livré dans l'application ChatGPT.

Ce code ne demande aucune clé d'API supplémentaire. Les droits de votre compte, vos limites d'utilisation et les conditions de vos fournisseurs continuent de s'appliquer. Le coût affiché par le mod Équipe de sessions est une **estimation en équivalent API**, en dollars US, pas votre facture.

## Installer, puis faire un premier essai

Depuis une copie permanente de ce dépôt :

```bash
python3 scripts/setup.py
```

Cette commande ne fait que contrôler les prérequis et afficher les commandes prévues. Si les contrôles passent, lisez [les notes d'installation](docs/INSTALL.md), puis lancez :

```bash
python3 scripts/setup.py --apply
```

Ouvrez ensuite une **nouvelle session Claude Code**. Dans cette session :

```text
/codex-cu status
/threads setup
```

Utilisez ensuite le [prompt de la démo Calculator → TextEdit](prompts/computer-use-demo.txt) ou le [prompt à deux fils](prompts/threads-demo.txt). La [checklist complète des démos](docs/DEMO.md) décrit ce qu'un essai réussi doit montrer.

> **Les permissions font partie de l'installation.** Le mod Pilotage de l'ordinateur démarre sans aucune autorisation d'app partagée et avec l'autorisation automatique désactivée. Le mod Équipe de sessions conserve le réglage par défaut `bypassPermissions` de la vidéo pour les nouvelles sessions. Pour un mode plus restrictif, lancez `/threads mode default` avant de démarrer des fils. Utilisez un projet jetable pour votre premier essai.

## Contenu du kit

```text
plugins/
  codex-computer-use/     L'outil d'aiguillage, les commandes et le panneau d'autorisation
  threads/               La conversation principale, les sessions, le panneau, les plans et les tests
bridge/
  launch.mjs             Démarre le serveur de pilotage de Codex installé
  daemon.mjs             Garde les connexions ouvertes et gère les autorisations d'app
prompts/                 Prompts de création complets et démos prêtes à copier
scripts/setup.py         Contrôles en lecture seule, puis installation explicite
examples/                Un petit projet pour la démo d'Équipe de sessions
```

Votre connexion, vos autorisations d'app, votre historique de chat et vos fichiers personnels ne sont pas fournis avec ce dépôt. L'installation crée sur votre machine des réglages d'autorisation neufs et vides. Consultez [Confidentialité et permissions](docs/PRIVACY.md) pour savoir ce que les mods lisent et enregistrent une fois lancés.

## Les commandes que vous utiliserez

| Commande | Rôle |
| :--- | :--- |
| `/codex-cu on` / `/codex-cu off` | Changer la voie de pilotage de l'ordinateur |
| `/codex-cu status` | Consulter la voie actuelle et les autorisations |
| `/codex-cu auto on` / `/codex-cu auto off` | Activer ou désactiver l'autorisation automatique des apps |
| `/codex-cu forget all` | Effacer les apps toujours autorisées ; `auto off` reste une commande à part |
| `/threads` | Ouvrir le panneau de l'équipe |
| `/threads setup` | Contrôler la connexion, tmux et le dossier actuel |
| `/threads mode default` | Exiger les permissions normales dans les nouveaux fils |
| `/threads cap 4` | Fixer le nombre maximal de fils actifs |
| `/threads help` | Voir toutes les commandes |

Vous pouvez aussi demander en langage courant : « Lance un fil Haiku pour vérifier le README », « Dis au Relecteur de se concentrer sur les bugs visibles par les utilisateurs » ou « Attends les deux et rapporte leurs réponses ici ».

## Comprendre le câblage

```mermaid
flowchart LR
    A[Vous demandez à Claude] --> B[Claude choisit une action]
    B --> C[Le mod la transmet au démon local]
    C --> D[Les outils de Codex cliquent ou tapent]
    D --> E[Claude lit le résultat]
    E --> B
```

```mermaid
flowchart TB
    L[Votre conversation principale] --> R[Relecteur : sa propre session Claude]
    L --> C[Vérificateur : sa propre session Claude]
    R --> O[Les réponses reviennent à la conversation principale]
    C --> O
```

Le mod ne remplace pas le raisonnement de Claude par un autre modèle. Les outils de pilotage sont accessibles par MCP, une norme qui relie des applications d'IA à des outils. Le mod Équipe de sessions utilise la CLI de Claude pour lancer les sessions et `tmux` pour les garder actives ; il s'appuie sur des enregistrements et des messages pour les suivre et les orienter. [Lire l'explication en termes simples →](docs/HOW-IT-WORKS.md)

## Ce qui a été vérifié

Les mods exportés ont réussi **102 tests d'Équipe de sessions et 7 tests de Pilotage de l'ordinateur** avec l'outil de test des mods installé. Ces tests simulent le moteur ; ils ne prouvent pas qu'une nouvelle installation fonctionne de bout en bout sur le bureau. Le script d'installation a ses propres tests pour les autorisations vides, la préservation des fichiers existants, les chemins contenant des espaces et le choix des composants.

La transcription de la vidéo finale atteste que la démo Calculator/TextEdit fonctionne et que les fils apparaissent dans le panneau. Une nouvelle installation doit quand même passer les [critères d'acceptation en conditions réelles](docs/DEMO.md). La portée exacte de la vérification et les changements d'empaquetage sont consignés dans [Vérification](docs/VERIFICATION.md).

## Faire évoluer les mods

1. Partez d'un [prompt de création](prompts/) et nommez un comportement à changer.
2. Demandez à Claude d'inspecter l'API de création installée avant d'écrire du code.
3. Ajoutez un test ciblé et lancez la suite existante.
4. Testez le résultat dans une nouvelle session et un projet d'essai.

```bash
claude plugin test plugins/threads
claude plugin test plugins/codex-computer-use
python3 -m unittest discover -s tests
node --test tests/bridge.test.mjs
```

L'API des mods ne demande aucune étape `npm install` séparée : c'est l'environnement Claude compatible qui la fournit. Ne téléchargez pas, pour satisfaire ces imports, un paquet sans rapport au nom proche.

## Limites

- Les mises à jour d'applications peuvent changer le moteur privé ou l'API des mods. Trouver le dossier de réglages le plus récent ne met pas le pont à l'abri des mises à jour.
- Le comportement des applications de bureau varie. La démo Calculator/TextEdit évite les glisser-déposer sur un canevas.
- Deux fils peuvent utiliser des apps différentes ; le pont empêche deux appelants de tenir la même app tant que sa réservation est active.
- Les copies séparées du projet empêchent les modifications simultanées d'un même fichier, mais une fusion peut encore produire des conflits.
- La visibilité dans la barre latérale et les outils de chat natifs dépendent de votre application et de votre compte. La recette facultative `native-threads` est distincte de la voie automatique CLI/tmux.

## À propos

Projet communautaire indépendant, publié par XAIS. Ni affilié à Anthropic ni à OpenAI, ni approuvé par eux. D'après un kit open source sous licence MIT ; voir LICENSE.
