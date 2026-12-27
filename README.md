# Site YB Digiora (v9, en catalogue)

Site statique (HTML/CSS/JS), hébergé sur GitHub Pages, adresse ybdigiora.com.

## Les fichiers
- `index.html` : la page. `style.css` : les couleurs et la mise en page. `main.js` : le menu, la recherche, le lecteur vidéo, le message de devis et les captures.
- `videos/` : les 5 extraits du rayon Vidéos, chargés seulement au toucher (2 Mo au plus).
- `img/` : les images de la page (`rayon-*` pour l’ouverture, `video-*` pour les vidéos). `fonts/` : les polices Manrope et Inter (licences libres dans le même dossier).
- `ramadan.html` : le planning du guide Ramadan. Son adresse est imprimée dans le guide vendu, il ne faut pas la changer.
- `CNAME`, `robots.txt`, `sitemap.xml` : le domaine et Google.

## Où modifier
- Numéro WhatsApp : chercher `224615434488` dans `index.html` et `main.js`.
- Produits de la boutique : section `boutique` de `index.html`, une carte `<article>` par produit.
- Une vidéo de plus : le fichier dans `videos/`, son image dans `img/`, puis une ligne `class="film"` dans la section `videos`.
- Les mots trouvés par la recherche : `data-k` sur chaque carte. Les lignes vides avant la section `boutique` se gardent.
- Après un changement de `style.css` ou `main.js` : augmenter `?v=14` dans `index.html`, sinon les visiteurs gardent l'ancienne version.

## Revenir en arrière
L’accueil bleu nuit du 27 décembre (avant le catalogue) est gardé dans la branche `ancien-accueil-27-dec-soir`.
L’accueil du 25 décembre est gardé dans la branche `ancien-accueil-27-dec-2026`, et le site d’avant dans `ancien-site-25-dec-2026`.
