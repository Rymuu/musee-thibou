# Le musée de Thibou

Une application Angular 22 pour explorer les 316 pièces du musée d'_Animal Crossing: New Horizons_ : poissons, insectes, créatures marines, fossiles et œuvres d'art. On cherche, on filtre, et on coche ce qu'on a déjà trouvé.

**Voir le site : https://rymuu.github.io/musee-thibou/**

Projet scolaire (exercice 5, moteur de recherche), sans but commercial.

## Lancer le projet

Il faut Node 26 et npm.

```bash
npm install
npm start
```

Puis ouvrir http://localhost:4200.

| Commande        | Effet                          |
| --------------- | ------------------------------ |
| `npm start`     | Lance le site en développement |
| `npm run build` | Construit le site dans `dist/` |
| `npm test`      | Lance les tests                |

À chaque envoi sur `master`, `.github/workflows/pages.yml` lance les tests puis met le site en ligne.

## Configuration et clé d'API

**Aucune clé n'est nécessaire** : les données viennent de l'API Cargo de Nookipedia, qui est publique.

Les réglages sont dans `src/environments/environment.ts`. `npm install` crée ce fichier à partir de `environment.example.ts`, sans écraser celui qui existe. Git l'ignore : une clé écrite dedans ne part dans aucun commit.

| Réglage  | Rôle                                                                 |
| -------- | -------------------------------------------------------------------- |
| `apiUrl` | Adresse de l'API                                                     |
| `apiKey` | Clé, envoyée dans l'en-tête `X-API-KEY`. Vide = pas d'en-tête envoyé |

Il faut laisser `apiKey` vide avec l'API actuelle : elle refuse les requêtes du navigateur qui portent cet en-tête. Le réglage est prêt pour une API ou un proxy qui demande une clé.

Une clé placée dans une application Angular reste lisible dans le navigateur. Pour la cacher vraiment, il faudrait passer par un serveur (proxy).

## Fonctionnalités

- Recherche par nom, dans une aile ou dans tout le musée
- Filtres par lieu, taille d'ombre, mois et hémisphère ; tri par nom, prix, rareté ou numéro
- Liste rangée par saison (avec le tri par nom) : les pièces du mois en cours d'abord, puis celles qui reviennent
- Liste découpée en pages de 24 pièces
- Résultats en liste ou en slider (flèches à l'écran, clavier ou glissement)
- Fenêtre de détail : grande image, informations, petit texte et pièces voisines
- Comparaison entre la vraie œuvre et la copie de Rounard
- Collection « Je l'ai » et avancement, gardés d'une visite à l'autre (`localStorage`)
- Messages d'erreur lisibles, avec un bouton pour réessayer
- Affichage adapté au téléphone

## Équivalences avec le sujet

Le sujet décrit un moteur de recherche de photos sur Flickr. Voici ce que chaque élément devient ici.

| Sujet (Flickr)                      | Musée de Thibou                                                               |
| ----------------------------------- | ----------------------------------------------------------------------------- |
| Titre, auteur, date sur la vignette | Nom, prix, lieu et mois de présence ; pour l'art, titre réel, artiste et date |
| Galerie                             | Aile du musée, choisie avec les onglets                                       |
| Taille de l'image                   | Taille de l'ombre                                                             |
| Dates d'upload min / max            | Mois de présence, de… jusqu'à…, selon l'hémisphère                            |
| Tags                                | Lieu de capture                                                               |
| Tri par date ou pertinence          | Tri par nom, prix, rareté ou numéro                                           |
| Autres photos de l'auteur           | Pièces du même lieu, de la même ombre, du même squelette ou du même artiste   |
| Commentaires                        | « Quand on l'attrape » ou « Le mot de Thibou »                                |
| Position géographique               | Lieu de capture                                                               |
| Filtre NSFW                         | **Aucun équivalent** : le jeu est tout public, il n'y a rien à filtrer        |

## Organisation du code

```text
src/app/
  models/       types, traductions, filtres : du TypeScript sans Angular
  services/     appels à l'API, pièces chargées, collection du visiteur
  components/   recherche, filtres, résultats, slider, fiche, détail…
  pages/        accueil, guide du musée, page d'une aile
```

- Tous les appels HTTP sont dans `nookipedia.service.ts`. Les cinq ailes sont demandées en parallèle, une seule fois : la recherche et les filtres travaillent ensuite sur ces données, sans nouvelle requête.
- `nookipedia.mapper.ts` traduit les réponses de l'API (tout en texte) en modèles typés.

## Sources

- Données et images des pièces : [Nookipedia](https://nookipedia.com)
- Noms français : [ACNHAPI](https://github.com/alexislours/ACNHAPI) (licence MIT)
- Police : [Nunito](https://fontsource.org/fonts/nunito)
- Petits textes du détail : écrits pour ce projet

_Animal Crossing_, ses personnages et ses images appartiennent à Nintendo. Ce site n'est ni affilié à Nintendo ni approuvé par Nintendo.
