# Portfolio de Kimia — adaptation fidèle de la maquette choisie

L'accueil `index.html` reproduit précisément la composition de l'image de référence que tu as choisie, avec le ciel bleu, le vinyle, les quatre dossiers et l'appareil rose.

- **Ordinateur :** la maquette est utilisée comme décor afin de respecter exactement l'apparence demandée. Les zones correspondantes sont de vrais liens HTML (rubriques, menu, boutons, icônes de l'appareil). Le label rose du vinyle tourne via CSS, et le bouton « fleur/rouage » en haut à droite arrête ou relance le mouvement. Le bouton loupe ouvre la recherche dans les rubriques.
- **Téléphone :** le même thème est adapté en HTML/CSS pour que le contenu reste lisible. Les quatre dossiers sont également cliquables.
- **Pages internes :** les fichiers `projects.html`, `competences.html`, `formations.html` et `contact.html` et leurs contenus existants sont conservés.
- **Retour :** `bureau.html` est une copie de l'accueil pour ne pas casser les liens de retour des pages internes.
- **CV :** téléchargement depuis `documents/Kimia MAVINGA - CV - Stage 2026.pdf`.
- Compatible GitHub Pages sans installation. Il suffit d'ouvrir `index.html`.

## Fichiers spécifiques au rendu fidèle

- `assets/portfolio/maquette-exacte.webp` — image de référence adaptée au web.
- `assets/portfolio/etiquette-vinyle.png` — découpe du centre du disque pour la rotation.
- `assets/portfolio/appareil-rose.png` — découpe pour l'affichage sur téléphone.
- `css/maquette-fidele.css` — mise en page et interface téléphone.
- `js/maquette-fidele.js` — pause, recherche et interactions.

**Note technique :** pour conserver l'image *exacte* sur ordinateur, le texte et les cartes de la maquette sont intégrés dans le fond illustré ; les liens et descriptions accessibles existent en HTML séparément. Pour changer le texte ou la disposition sur ordinateur par la suite, il faudra modifier l'illustration ou refaire les éléments sous forme de calques HTML indépendants.
