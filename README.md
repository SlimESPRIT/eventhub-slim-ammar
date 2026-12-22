# EventHub — Slim Ammar

Application Angular standalone pour consulter des événements étudiants, voir leurs détails, les filtrer par catégorie et gérer des favoris. Tout est côté client.

## Versions
Angular 21, Node.js 22.

## Installation et lancement
    npm install
    npm start        # http://localhost:4200
    npm run build

Si `npm install` affiche l'erreur « edgesOut » : `npx npm@11 install`.

## Composants
- **Header** : titre, menu avec lien actif et compteur de favoris.
- **EventList** : liste les événements et gère le filtre de catégorie avec des Signals.
- **EventCard** : affiche un événement (`input()`) et signale le clic sur favori (`output()`).
- **EventDetails** : affiche l'événement dont l'identifiant est dans la route, ou un message d'erreur.
- **About** : présentation, chargée en lazy loading.
- **NotFound** : page affichée pour une URL inconnue.

## Choix techniques
Les données sont dans `src/app/data/events.ts` pour être partagées entre la liste et le détail. Les favoris sont dans `FavoritesService` pour être conservés pendant la navigation (ils sont perdus au rechargement de la page).

## Fonctionnalités
Liste, filtre, liste vide (catégorie « Culture »), favoris, détail, routage, redirection, page 404, affichage mobile.

## Captures
![Liste](docs/liste.png)
![Détail](docs/detail.png)
![Mobile](docs/mobile.png)
