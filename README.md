# Coder ses premières CGU en HTML

Mini-site pédagogique pour baliser ses premières conditions générales d’utilisation en HTML, sans jamais avoir codé.

Clin d’œil à une demande bien réelle : une DPO reçoit d’une équipe de développement le ticket
« Tu peux juste les mettre en HTML ? ». Le visiteur arrive sur ce ticket (WEB-042, dans le petit
portail d’une équipe fictive) et le traite du point de vue de la personne qui le reçoit : le texte
des CGU est déjà validé, il reste à le baliser. Les personnages sont anonymes et les échanges
fictifs ; l’humour reste dans le fil du ticket, les consignes et les corrections restent sobres.

## Lancer le site

```bash
python3 -m http.server 8000
```

Puis ouvrir http://localhost:8000 dans un navigateur.

## Parcours

La zone de code contient d’emblée le texte du ticket, sans balise. L’apprenant le balise en
quatre étapes cumulatives, pour obtenir un seul document :

1. Le titre : « Conditions générales d’utilisation » dans `<h1>`
2. L’objet : « Objet du portail » dans `<h2>`, puis la phrase de présentation dans `<p>`
3. Les règles : « Règles d’utilisation » dans `<h2>` et une liste `<ul>` d’au moins deux `<li>`
   (formulations libres)
4. Le lien demandé en recette : `id="regles"` sur le titre des règles et, au début du document,
   `<a href="#regles">Aller aux règles d’utilisation</a>`

Avant la dernière étape, les lignes du ticket pas encore balisées ne sont pas reprochées : seule
la partie traitée jusqu’ici est vérifiée.

## Interface

- Sur ordinateur, trois colonnes : le ticket WEB-042 et la consigne à gauche, l’éditeur au centre
  (avec numéros de ligne, la ligne citée par un retour d’erreur y est marquée), et à droite le
  rendu, présenté comme une vraie page de CGU, qui reste visible pendant le défilement.
- Sur téléphone : le ticket, la consigne, l’éditeur, « Vérifier mon code », puis le rendu.
- La progression reste discrète : « Étape 2 sur 4 · Structurer une rubrique », avec quatre
  pastilles pour revenir à une étape.
- À l’étape 4, un retour de recette apparaît dans le ticket et introduit les ancres HTML.
- Après la dernière validation, « cgu.html est prêt » passe devant, avec le bouton
  « Télécharger cgu.html » et une réplique de la DPO. Cette réplique reste dans l’atelier.

La progression est recalculée à chaque saisie à partir du code réel : une étape validée
puis cassée passe « à revoir ».

## Sauvegarde et reprise

- Le code et l’étape en cours sont enregistrés dans le navigateur (`localStorage`) à chaque
  saisie et à la fermeture de l’onglet. Au retour, le brouillon est restauré et les exercices
  réussis sont recalculés à partir du code.
- Si le stockage local est bloqué, l’atelier reste utilisable et indique que la sauvegarde
  automatique est indisponible.
- « Recommencer l’atelier » demande une confirmation, puis efface le brouillon et remet le
  texte du ticket. « Annuler » ou Échap ne changent rien.
- Les brouillons des versions précédentes (même clé `cgu-atelier-v2`) restent récupérables :
  un brouillon personnalisé est gardé tel quel et reste valable, même avec l’ancien texte
  d’exemple ; un brouillon resté au texte de départ d’origine reçoit le texte complet du ticket.

## Aperçu et export

- L’aperçu et le fichier exporté ne gardent que les balises enseignées (`h1`, `h2`, `p`, `ul`,
  `li`, `a`) et les attributs `id` et `href="#…"`. Le reste est retiré, et l’aperçu le signale.
- L’aperçu est une iframe `sandbox` sans aucune autorisation : aucun script ne s’y exécute.
  Les liens `#…` y fonctionnent pour tester le lien vers les règles.
- Quand les quatre exercices sont réussis, « Télécharger ma page de CGU » produit `cgu.html` :
  un document autonome (doctype, `lang="fr"`, UTF-8, titre d’onglet, styles intégrés) qui
  ne contient que la page de CGU de l’élève et la mention « Exemple pédagogique de CGU ».
  En bas du fichier, et seulement là, un `<footer>` ajoute un petit mot de bonne continuation.
  Il est écrit au moment de construire le fichier : il n’entre ni dans le brouillon, ni dans
  l’aperçu, et n’apparaît qu’une fois, quel que soit le nombre de téléchargements.

## Fichiers

- `index.html` : la page de l’atelier
- `styles.css` : la mise en page (ticket, éditeur, page de CGU)
- `app.js` : le contenu des étapes, l’analyse du code, la vérification, les indices et la progression
- `fonts/` : polices Atkinson Hyperlegible et IBM Plex Mono (licence SIL OFL), servies localement

Aucun framework, aucune compilation, aucun appel réseau.
