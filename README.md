# Coder ses premières CGU en HTML

Mini-site pédagogique pour écrire ses premières conditions générales d’utilisation en HTML, sans jamais avoir codé.
Le contenu porte sur les règles d’un club de jeux fictif, le Club des Dés du Jeudi.

## Lancer le site

```bash
python3 -m http.server 8000
```

Puis ouvrir http://localhost:8000 dans un navigateur.

## Parcours

L’apprenant construit une seule page de CGU en quatre étapes cumulatives, dans une même zone de code :

1. Le titre : `<h1>`
2. Le club : un sous-titre `<h2>` « Objet du site » et une phrase dans `<p>`
3. Les règles : un sous-titre « Règles du club » et une liste `<ul>` d’au moins deux `<li>`
4. Le lien : `id="regles"` sur le titre des règles et un lien `<a href="#regles">` en haut du document

La progression est recalculée à chaque saisie à partir du code réel : une étape validée
puis cassée passe « à revoir ».

## Sauvegarde et reprise

- Le code et l’étape en cours sont enregistrés dans le navigateur (`localStorage`) à chaque
  saisie et à la fermeture de l’onglet. Au retour, le brouillon est restauré et les exercices
  réussis sont recalculés à partir du code.
- Si le stockage local est bloqué, l’atelier reste utilisable et indique que la sauvegarde
  automatique est indisponible.
- « Recommencer l’atelier » demande une confirmation, puis efface le brouillon et remet le
  texte de départ. « Annuler » ou Échap ne changent rien.

## Aperçu et export

- L’aperçu et le fichier exporté ne gardent que les balises enseignées (`h1`, `h2`, `p`, `ul`,
  `li`, `a`) et les attributs `id` et `href="#…"`. Le reste est retiré, et l’aperçu le signale.
- L’aperçu est une iframe `sandbox` sans aucune autorisation : aucun script ne s’y exécute.
  Les liens `#…` y fonctionnent pour tester le sommaire.
- Quand les quatre exercices sont réussis, « Télécharger ma page de CGU » produit `cgu.html` :
  un document autonome (doctype, `lang="fr"`, UTF-8, titre d’onglet, styles intégrés) qui
  reprend le texte de l’élève et la mention « Exemple pédagogique de CGU ».

## Fichiers

- `index.html` : la page de l’atelier
- `styles.css` : la mise en page façon manuel pratique
- `app.js` : le contenu des étapes, l’analyse du code, la vérification, les indices et la progression
- `fonts/` : polices Atkinson Hyperlegible et IBM Plex Mono (licence SIL OFL), servies localement

Aucun framework, aucune compilation, aucun appel réseau.
