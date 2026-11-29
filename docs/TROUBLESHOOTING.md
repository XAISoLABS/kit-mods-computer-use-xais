# Dépannage

| Ce que vous voyez | Ce qu'il faut essayer |
| :--- | :--- |
| Claude ne trouve pas `claude-code` ou ne charge pas les modules de hooks | Votre Claude Code n'inclut peut-être pas l'API des mods requise. Consultez la documentation de création de mods installée et votre version. N'installez pas un paquet npm au nom proche. |
| `/codex-cu` ou `/threads` est absent | Vérifiez `claude plugin list`, puis ouvrez une nouvelle session. Les changements faits en cours de session peuvent ne pas s'y charger. |
| Aucune configuration Codex trouvée | Configurez d'abord le pilotage de l'ordinateur dans l'application ChatGPT/Codex pour Mac. Vérifiez les chemins indiqués dans INSTALL.md. |
| Une mise à jour de ChatGPT a cassé le pont | Inspectez le `.mcp.json` local le plus récent et le chemin de l'environnement d'exécution. La recherche de dossier ne peut pas absorber tous les changements de protocole ou d'API. |
| La permission d'une app a été refusée | Utilisez le panneau d'autorisation. Respectez le refus ; ne le contournez pas. Pour un test, n'autorisez que Calculator et TextEdit. |
| Une app est occupée dans une autre session | Laissez cette tâche se terminer, utilisez une autre app ou attendez l'expiration de sa réservation. N'envoyez pas de clics concurrents. |
| La connexion d'un fil a expiré | Lancez `claude auth login` dans Terminal, puis `/threads setup`. La connexion de l'application de bureau et celle de la CLI peuvent différer. |
| Les fils tournent en mode intégré | Vérifiez la connexion, tmux et la confiance du dossier. Les fils intégrés ne sont pas des sessions séparées et ne peuvent pas changer de modèle indépendamment. |
| Un fil n'apparaît pas dans la barre latérale | Vérifiez la prise en charge de Remote Control et l'état réel de la session. La visibilité dans la barre latérale dépend du compte et de l'application. |
| Un plan attend | Il est peut-être à la validation d'étape que vous avez demandée. Consultez la note de passation, puis validez ou demandez une correction. |
| Le coût d'un fil diffère de votre facture | Le panneau affiche une estimation en équivalent API, en dollars US, calculée d'après l'utilisation ; ce n'est pas la facturation de votre abonnement. |
| Le glisser-déposer sur un canevas échoue | Commencez par la démo Calculator/TextEdit. La prise en charge du glisser-déposer varie selon les apps, et cette démo n'en a pas besoin. |

## Demandez à Claude de diagnostiquer, pas de deviner

```text
Inspecte le code source de ce mod, la documentation actuelle de création de plugins et l'aide de la CLI concernée. Identifie la première étape qui échoue. Montre l'erreur exacte sans exposer d'identifiants ni le contenu personnel de mes apps. Distingue un outil absent de ce chat d'une fonction prise en charge ailleurs. Corrige une seule pièce, lance les tests ciblés, puis dis-moi quels contrôles ont réussi et lesquels demandent encore un test réel. Ne contourne pas un vrai refus.
```

Si vous ouvrez une issue, indiquez la version, l'étape qui échoue et une reproduction minimale. Retirez d'abord de vos journaux les noms d'utilisateur, les chemins personnels absolus, le contenu des apps, les transcriptions, les tokens et les réglages d'autorisation.
