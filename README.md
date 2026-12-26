# Jeu de la parole

Quiz de 2 à 4 joueurs, à distance et en même temps, sur les 183 chapitres du Message de Matthieu 25:6 (661 questions rédigées et 5 119 phrases à compléter, chacune avec sa référence).

## Fichiers

| Fichier | Rôle |
|---|---|
| `index.html` | L'écran et le déroulement du jeu |
| `questions.js` | Les questions, classées par chapitre |
| `phrases.js` | Les phrases à compléter, reprises mot pour mot des prédications |
| `reseau.js` | La liaison en direct entre les joueurs |
| `mqtt.min.js` | Bibliothèque MQTT.js (licence MIT), utilisée par `reseau.js` |

Site statique : aucune compilation, aucune variable d'environnement.

## Essayer sur son ordinateur

    python3 -m http.server 8000

Puis ouvrir http://localhost:8000.

## Ajouter ou corriger une question

Dans `questions.js`, chaque question tient sur une ligne :

    [paragraphe, "question", "bonne réponse", ["fausse 1", "fausse 2", "fausse 3"], "ce que dit le paragraphe"],

Dans `phrases.js`, le mot à trouver est remplacé par `¤` :

    [paragraphe, "phrase avec ¤", "mot", ["autre mot 1", "autre mot 2", "autre mot 3"]],

Le jeu propose d'abord les questions que l'admin n'a jamais vues sur son appareil, puis les plus anciennes.

## Rôle de l'admin

La personne qui crée la partie en est l'admin : elle choisit 2, 3 ou 4 joueurs, lance la partie et peut retirer un joueur à tout moment. Un joueur retiré ne peut plus rejoindre cette partie.

L'adresse du site seule ouvre votre propre salon, dont vous êtes l'admin. Le lien d'invitation (`#salon=…`) ouvre le site en invité : prénom et bouton « Rejoindre », sans aucun réglage.

## Synchronisation

L'appareil de l'admin mène le jeu : il envoie chaque seconde la question en cours et le temps écoulé, et les autres calent leur chronomètre dessus. Après chaque réponse, la question suivante part seule au bout de 8 secondes (`PAUSE_REP` dans `index.html`).

## Liaison entre les joueurs

Le lien d'invitation contient un code de salon. Les messages passent par des relais MQTT publics (EMQX et HiveMQ), chiffrés avec une clé tirée de ce code. Ces relais gratuits n'offrent pas de garantie de disponibilité : s'ils ne répondent pas, le jeu seul continue de fonctionner. Pour utiliser votre propre relais, changez la liste `RELAIS` en haut de `reseau.js`.
