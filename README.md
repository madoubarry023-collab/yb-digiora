# Site YB Digiora (v7)

Site statique (HTML/CSS/JS), hébergé sur GitHub Pages, adresse ybdigiora.com.

## Les fichiers
- `index.html` : la page. `style.css` : les couleurs et la mise en page. `main.js` : le menu, le message de devis et les captures.
- `img/` : les images de la page. `fonts/` : la police Red Hat (licence libre dans `fonts/LICENSE.txt`).
- `ramadan.html` : le planning du guide Ramadan. Son adresse est imprimée dans le guide vendu, il ne faut pas la changer.
- `formation/` : la page de vente de la formation (ybdigiora.com/formation). Le prix est écrit à 4 endroits dans `formation/index.html` : le changer là aussi si le prix de la boutique change.
- `CNAME`, `robots.txt`, `sitemap.xml` : le domaine et Google.

## Où modifier
- Numéro WhatsApp : chercher `224615434488` dans `index.html` et `main.js`.
- Produits de la boutique : section `boutique` de `index.html`, une carte `<article>` par produit.
- Après un changement de `style.css` ou `main.js` : augmenter `?v=10` dans `index.html`, sinon les visiteurs gardent l'ancienne version.

## Revenir en arrière
L'ancien site est gardé dans la branche `ancien-site-25-dec-2026`.
