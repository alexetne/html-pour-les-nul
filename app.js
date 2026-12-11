/* ------------------------------------------------------------
   Coder ses premières CGU en HTML
   Un seul document, construit en quatre étapes cumulatives.
   Pas de framework : analyse du code, aperçu en direct,
   vérification précise, indices et progression enregistrée.
   ------------------------------------------------------------ */
(() => {
  "use strict";

  // Le texte validé, tel qu'il arrive dans le ticket : rien n'est encore balisé.
  const TEXTE_TITRE = "Conditions générales d’utilisation";
  const TEXTE_OBJET = ["Objet du portail", "Le portail permet aux membres de consulter les ressources de l’équipe."];
  const TEXTE_REGLES = ["Règles d’utilisation", "Ne pas partager ses identifiants", "Signaler tout contenu inapproprié"];
  const TEXTE_LIEN = "Aller aux règles d’utilisation";
  const TEXTE_DEPART = [TEXTE_TITRE, "", ...TEXTE_OBJET, "", ...TEXTE_REGLES].join("\n");
  // Texte de départ de la version précédente de l'atelier : un brouillon
  // resté tel quel est remplacé par le nouveau texte du ticket.
  const ANCIEN_DEPART = "conditions generales d'utilisation";
  const CLE_STOCKAGE = "cgu-atelier-v2";

  /* =========================================================
     1. Contenu des étapes
     ========================================================= */

  const c = (txt) => `<code class="tag">${echapper(txt)}</code>`;
  const q = (txt) => `«&nbsp;${echapper(txt)}&nbsp;»`;

  const ETAPES = [
    {
      court: "Le titre",
      titre: "Baliser le titre",
      mission: "À toi de livrer cgu.html. Commence par baliser le titre.",
      notion: `En HTML, on entoure un texte de <strong>balises</strong> pour dire au navigateur ce qu’il est. La balise ${c("<h1>")} veut dire «&nbsp;titre principal&nbsp;».`,
      consigne: [
        `Le texte du ticket est déjà dans «&nbsp;Ton code&nbsp;». Sur la première ligne, clique juste avant le mot ${q("Conditions")} et tape ${c("<h1>")}.`,
        `Toujours sur la première ligne, clique juste après le mot ${q("utilisation")} et tape ${c("</h1>")}.`,
        "Clique sur «&nbsp;Vérifier mon code&nbsp;». Les autres lignes attendent les étapes suivantes&nbsp;: laisse-les telles quelles.",
      ],
      exemple: () => figureAnatomie(),
      indices: [
        "Le titre principal se code avec la balise `h1`. Regarde la figure 1 : combien de balises entourent « Guide d’accueil », et où sont-elles placées ?",
        "Place `<h1>` juste avant le mot « Conditions ». La deuxième balise va à la fin de la même ligne, après « utilisation » : c’est la même, avec une barre oblique en plus.",
        "La première ligne doit avoir cette forme : `<h1>` puis le texte du titre puis `</h1>`. Ne touche pas aux lignes du dessous.",
      ],
      bravo: () => ({
        titre: "Le titre principal est en place.",
        corps: "`<h1>` ouvre le titre et `</h1>` le referme : le navigateur l’affiche en grand, en tête du document.",
      }),
    },
    {
      court: "L’objet",
      titre: "Structurer une rubrique",
      mission: "Le titre est en place. Balise maintenant l’objet du portail : un sous-titre, puis sa phrase.",
      notion: `${c("<h2>")} crée un sous-titre, un cran sous le titre principal. ${c("<p>")} entoure un paragraphe de texte courant.`,
      consigne: [
        `Sur la ligne ${q(TEXTE_OBJET[0])}, tape ${c("<h2>")} tout au début et ${c("</h2>")} juste après le mot ${q("portail")}.`,
        `Sur la ligne suivante, tape ${c("<p>")} juste avant ${q("Le portail")} et ${c("</p>")} juste après le point final.`,
        "Clique sur «&nbsp;Vérifier mon code&nbsp;».",
      ],
      matiere: { source: "Texte fourni dans le ticket", lignes: TEXTE_OBJET, ou: "fin", repere: "objet" },
      exemple: () =>
        figureExemple(
          2,
          "<h2>Horaires</h2>\n<p>Les bureaux sont ouverts de 9 h à 18 h.</p>",
          "Dans un guide d’accueil : un sous-titre, puis une phrase qui explique la rubrique."
        ),
      indices: [
        "Un sous-titre s’écrit comme le titre principal, avec le chiffre 2 à la place du 1 : `<h2>` au début de la ligne « Objet du portail », `</h2>` à la fin.",
        "La phrase « Le portail permet… » est un paragraphe : entoure-la de `<p>` et `</p>`, sans changer ses mots.",
        "Forme attendue : `<h2>`, « Objet du portail », `</h2>`, puis à la ligne `<p>`, la phrase, `</p>`.",
      ],
      bravo: (T) => ({
        titre: "L’objet du portail est balisé.",
        corps: `Le navigateur affiche « ${extrait(textOf(T.ctx.objet), 40)} » plus petit que le titre principal, et la phrase en texte courant.`,
      }),
    },
    {
      court: "Les règles",
      titre: "Lister les règles",
      mission: "Il reste les règles d’utilisation : transforme-les en liste à puces.",
      notion: `Une liste à puces se construit en deux couches&nbsp;: ${c("<ul>")} entoure toute la liste, et chaque élément est entouré de ${c("<li>")}.`,
      consigne: [
        `Entoure ${q(TEXTE_REGLES[0])} de ${c("<h2>")} et ${c("</h2>")}, comme à l’étape 2.`,
        `Entoure chaque règle de ${c("<li>")} et ${c("</li>")}, sur sa propre ligne. Tu peux reformuler une règle ou en ajouter une.`,
        `Clique au début de la première règle, tape ${c("<ul>")} puis Entrée. Clique à la fin de la dernière règle, appuie sur Entrée et tape ${c("</ul>")}.`,
        "Clique sur «&nbsp;Vérifier mon code&nbsp;».",
      ],
      matiere: { source: "Texte fourni dans le ticket", lignes: TEXTE_REGLES, ou: "fin", repere: "regles", note: "Tu peux reformuler ces règles ou en ajouter d’autres." },
      exemple: () =>
        figureExemple(
          3,
          "<h2>À prévoir</h2>\n<ul>\n  <li>Un badge</li>\n  <li>Un ordinateur</li>\n</ul>",
          "Toute la liste est dans <ul>, et chaque puce dans son propre <li>."
        ),
      indices: [
        "Commence par le sous-titre « Règles d’utilisation » : il se balise exactement comme « Objet du portail » à l’étape 2.",
        "Entoure chaque règle de `<li>` et `</li>`. Ensuite, écris `<ul>` sur la ligne au-dessus de la première règle, et `</ul>` sous la dernière.",
        "Forme attendue : `<ul>`, puis une ligne `<li>`…`</li>` par règle, puis `</ul>`. Les `<li>` sont à l’intérieur de la liste.",
      ],
      bravo: (T) => {
        const n = T.ctx.lis ? T.ctx.lis.length : 2;
        return {
          titre: "Les règles sont en liste.",
          corps: `\`<ul>\` crée la liste et chaque \`<li>\` ajoute une puce : ta liste en compte ${n}.`,
        };
      },
    },
    {
      court: "Le lien",
      titre: "Relier le sommaire aux règles",
      mission: "La recette demande un sommaire : un lien en haut du document qui mène aux règles. C’est le rôle des ancres HTML.",
      notion: `Un lien s’écrit avec ${c("<a>")}. On le complète avec un <strong>attribut</strong>, une précision écrite dans la balise ouvrante sous la forme ${c('nom="valeur"')}. L’attribut ${c("href")} donne la destination du lien, l’attribut ${c("id")} donne un nom à une balise.`,
      consigne: [
        `Repère la ligne ${c("<h2>Règles d’utilisation</h2>")}. Clique juste après ${c("<h2")}, avant le ${c(">")}, et tape un espace puis ${c('id="regles"')}. La ligne devient ${c('<h2 id="regles">Règles d’utilisation</h2>')}.`,
        `Place le texte du lien, ${q(TEXTE_LIEN)}, tout en haut de ton code. Tape ${c('<a href="#regles">')} juste devant, puis ${c("</a>")} juste après le mot ${q("utilisation")} de cette ligne.`,
        "Clique sur «&nbsp;Vérifier mon code&nbsp;», puis sur le lien dans l’aperçu&nbsp;: le titre des règles doit se surligner.",
      ],
      matiere: { source: "Texte fourni par la recette", lignes: [TEXTE_LIEN], ou: "debut", note: "Ce texte deviendra le lien en haut de page." },
      exemple: () => figureLien(),
      indices: [
        "Commence par la destination : dans `<h2>` de « Règles d’utilisation », ajoute un espace puis `id=\"regles\"`, juste avant le `>`.",
        "Tout en haut de ton code, entoure « Aller aux règles d’utilisation » d’un lien `<a>` dont l’attribut `href` vaut `#regles`, puis ferme-le avec `</a>`.",
        "Le mot après # dans `href` et le mot dans `id` doivent être identiques, lettre pour lettre, sans accent ni majuscule en trop.",
      ],
      bravo: (T) => ({
        titre: "Ta page de CGU est complète.",
        corps: `Le lien \`href="#${T.ctx.cible || "regles"}"\` mène bien au titre « ${extrait(textOf(T.ctx.regles), 40)} ». Clique dessus dans l’aperçu : le navigateur descend jusqu’au titre et le surligne.`,
      }),
    },
  ];

  // Mission affichée une fois la page complète.
  const LIVRAISON = { mission: "Les quatre étapes sont validées : télécharge cgu.html et joins-le au ticket." };

  /* ---------- Figures d'exemple ---------- */

  function figureAnatomie() {
    return `
      <figure class="anatomy" aria-labelledby="fig-legende">
        <p class="anatomy-kicker">Exemple</p>
        <div class="anatomy-line">
          <span class="seg seg-open"><code>&lt;h1&gt;</code><span class="brace" aria-hidden="true"></span><span class="seg-label">ouvre</span></span>
          <span class="seg seg-content"><code>Guide d’accueil</code><span class="brace" aria-hidden="true"></span><span class="seg-label">le contenu</span></span>
          <span class="seg seg-close"><code>&lt;<mark class="slash">/</mark>h1&gt;</code><span class="brace" aria-hidden="true"></span><span class="seg-label">ferme</span></span>
        </div>
        <p class="anatomy-render" aria-hidden="true">Guide d’accueil</p>
        <figcaption id="fig-legende"><span class="fig-num">Fig. 1.</span>
          La balise s’ouvre, entoure le contenu, puis se referme. La fermeture contient une barre oblique ${c("/")}.
        </figcaption>
      </figure>`;
  }

  function figureExemple(num, code, legende) {
    return `
      <figure class="anatomy example" aria-labelledby="fig-legende">
        <p class="anatomy-kicker">Exemple</p>
        <pre class="example-code"><code>${colorer(code)}</code></pre>
        <div class="mini-page" aria-hidden="true">${code}</div>
        <figcaption id="fig-legende"><span class="fig-num">Fig. ${num}.</span> ${echapper(legende)}</figcaption>
      </figure>`;
  }

  function figureLien() {
    const code = '<a href="#contacts">Voir les contacts</a>\n…\n<h2 id="contacts">Contacts</h2>';
    return `
      <figure class="anatomy example example-link" aria-labelledby="fig-legende">
        <p class="anatomy-kicker">Exemple</p>
        <pre class="example-code"><code>${colorer(code)}</code></pre>
        <p class="route-title">Quand on clique, le navigateur :</p>
        <ol class="route">
          <li>lit la destination du lien, ${c("#contacts")}. Le ${c("#")} veut dire «&nbsp;dans cette page&nbsp;»&nbsp;;</li>
          <li>cherche la balise qui porte ${c('id="contacts"')}&nbsp;;</li>
          <li>fait défiler la page jusqu’à elle.</li>
        </ol>
        <figcaption id="fig-legende"><span class="fig-num">Fig. 4.</span>
          Le mot après ${c("#")} et le mot dans ${c("id")} sont identiques : c’est ce qui relie les deux.
        </figcaption>
      </figure>`;
  }

  function echapper(s) {
    return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
  }

  // Colore les balises d'un exemple : balises en bleu, valeurs d'attribut surlignées.
  function colorer(code) {
    return echapper(code).replace(/&lt;(\/?)([a-z0-9]+)((?:\s+[a-z-]+=&quot;[^&]*&quot;)*)&gt;/g, (m, slash, nom, attrs) => {
      const a = attrs.replace(/([a-z-]+)=&quot;([^&]*)&quot;/g, '<span class="tk-attr">$1</span>=&quot;<span class="tk-val">$2</span>&quot;');
      return `<span class="tk">&lt;${slash}${nom}</span>${a}<span class="tk">&gt;</span>`;
    });
  }

  /* =========================================================
     2. Analyse du document
     Un petit analyseur qui garde la position de chaque balise
     dans le code, pour pouvoir dire « regarde la ligne 4 ».
     ========================================================= */

  const VIDES = new Set(["br", "hr", "img", "input", "meta", "link", "wbr"]);
  const CONNUES = new Set(
    ("a abbr article aside b blockquote br caption code dd div dl dt em figcaption figure footer " +
      "h1 h2 h3 h4 h5 h6 header hr i img li main mark nav ol p pre section small span strong sub sup " +
      "table tbody td th thead tr u ul time").split(" ")
  );
  const TITRES = new Set(["h1", "h2", "h3", "h4", "h5", "h6"]);
  // Balises qui ne peuvent contenir que du texte (et des balises de texte).
  const TEXTE_SEUL = new Set(["h1", "h2", "h3", "h4", "h5", "h6", "p", "a", "strong", "em", "b", "i", "span"]);
  const BLOCS = new Set(["h1", "h2", "h3", "h4", "h5", "h6", "p", "ul", "ol", "li", "nav", "div", "section", "header", "footer", "main", "article", "aside"]);
  const REFERMABLES = new Set(["h1", "h2", "h3", "h4", "h5", "h6", "p", "li", "a", "ul", "ol"]);

  const RE_BALISE = /<(\/)?([a-zA-Z][a-zA-Z0-9]*)((?:\s+[^\s"'<>\/=]+(?:\s*=\s*(?:"[^"<>]*"|'[^'<>]*'|[^\s"'=<>`]+))?)*)\s*(\/)?>/y;
  const RE_ATTR = /([^\s"'<>\/=]+)(?:\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s"'=<>`]+)))?/g;

  function analyser(src) {
    const racine = { type: "el", name: "#racine", attrs: {}, children: [], start: 0, end: src.length };
    const pile = [racine];
    const erreurs = []; // erreurs d'écriture : chevrons, barres, guillemets
    const elements = [];
    const textes = [];
    let debutTexte = 0;
    let i = 0;

    const sommet = () => pile[pile.length - 1];

    const ajouterTexte = (fin) => {
      if (fin > debutTexte) {
        const t = { type: "text", text: src.slice(debutTexte, fin), start: debutTexte, end: fin, parent: sommet() };
        sommet().children.push(t);
        textes.push(t);
      }
    };

    const fermer = (el, fin, err) => {
      if (err && !el.err) el.err = err;
      el.end = fin;
      pile.pop();
    };

    while (i < src.length) {
      const car = src[i];

      if (car === "<") {
        if (src.startsWith("<!--", i)) {
          ajouterTexte(i);
          const f = src.indexOf("-->", i + 4);
          i = f === -1 ? src.length : f + 3;
          debutTexte = i;
          continue;
        }
        RE_BALISE.lastIndex = i;
        const m = RE_BALISE.exec(src);
        if (m) {
          ajouterTexte(i);
          traiterBalise(m, i, i + m[0].length);
          i += m[0].length;
          debutTexte = i;
          continue;
        }
        ajouterTexte(i);
        const d = diagnostiquer(src, i);
        erreurs.push(d);
        i = d.reprise;
        debutTexte = i;
        continue;
      }

      if (car === ">") {
        const avant = src.slice(Math.max(0, i - 8), i).split("\n").pop();
        const nom = avant.match(/(\/?[a-zA-Z][a-zA-Z0-9]*)$/);
        erreurs.push({
          type: "sans-ouverture",
          start: i - (nom ? nom[1].length : 0),
          end: i + 1,
          morceau: (nom ? nom[1] : "") + ">",
        });
      }
      i++;
    }
    ajouterTexte(src.length);
    while (pile.length > 1) fermer(sommet(), src.length, { type: "jamais-fermee" });

    function traiterBalise(m, debut, fin) {
      const fermante = !!m[1];
      const nom = m[2].toLowerCase();
      const brut = m[0];

      if (fermante) {
        let j = pile.length - 1;
        while (j > 0 && pile[j].name !== nom) j--;
        if (j > 0) {
          while (pile.length - 1 > j) fermer(sommet(), debut, { type: "non-fermee-avant", parentNom: nom, pos: debut });
          const el = sommet();
          el.closeStart = debut;
          el.closeRaw = brut;
          if (m[2] !== nom) el.majuscules = true;
          fermer(el, fin);
          return;
        }
        const s = sommet();
        if (s !== racine && REFERMABLES.has(s.name) && REFERMABLES.has(nom)) {
          s.closeStart = debut;
          s.closeRaw = brut;
          fermer(s, fin, { type: "melange", ferme: nom, pos: debut, posFin: fin });
          return;
        }
        erreurs.push({ type: "fermeture-seule", nom, start: debut, end: fin, morceau: brut });
        return;
      }

      // Balise ouvrante
      const attrs = {};
      const attrList = [];
      let a;
      RE_ATTR.lastIndex = 0;
      while ((a = RE_ATTR.exec(m[3])) !== null) {
        if (!a[0]) { RE_ATTR.lastIndex++; continue; }
        const val = a[2] !== undefined ? a[2] : a[3] !== undefined ? a[3] : a[4];
        attrs[a[1].toLowerCase()] = val === undefined ? null : val;
        attrList.push({ nom: a[1].toLowerCase(), val: val === undefined ? null : val });
      }

      if (nom === "h" && attrList.length && /^\d$/.test(attrList[0].nom)) {
        erreurs.push({ type: "espace-nom", start: debut, end: fin, morceau: brut });
        return;
      }
      const courbes = attrList.find((x) => x.val && /[“”«»„‘’]/.test(x.val));
      if (courbes) {
        erreurs.push({ type: "guillemets-courbes", start: debut, end: fin, morceau: brut });
        return;
      }

      const el = {
        type: "el", name: nom, attrs, attrList, children: [], start: debut, openEnd: fin, end: fin,
        raw: brut, majuscules: m[2] !== nom, parent: null,
      };
      if (!CONNUES.has(nom)) el.err = { type: "inconnue" };

      // Le navigateur referme tout seul certaines balises : on le signale.
      let s = sommet();
      if (s !== racine && s.name === nom && (TEXTE_SEUL.has(nom) || nom === "li")) {
        fermer(s, debut, { type: "rouverte", suivante: el });
      } else {
        while (s !== racine && BLOCS.has(nom) && TEXTE_SEUL.has(s.name)) {
          fermer(s, debut, { type: "non-fermee-avant-bloc", suivanteNom: nom, pos: debut });
          s = sommet();
        }
      }
      el.parent = sommet();
      sommet().children.push(el);
      elements.push(el);
      if (!VIDES.has(nom) && !m[4]) pile.push(el);
    }

    return { src, racine, elements, textes, erreurs, ctx: {} };
  }

  function diagnostiquer(src, i) {
    const gt = src.indexOf(">", i + 1);
    const lt = src.indexOf("<", i + 1);
    const nl = src.indexOf("\n", i);
    if (gt === -1 || (lt !== -1 && lt < gt) || (nl !== -1 && nl < gt)) {
      const fin = Math.min(...[lt, nl, src.length].filter((x) => x > i));
      const morceau = src.slice(i, fin);
      if (/^<\s*\\/.test(morceau)) return { type: "barre-inverse", start: i, end: fin, morceau, reprise: i + 1 };
      return { type: "sans-fermeture", start: i, end: fin, morceau, reprise: i + 1 };
    }
    const morceau = src.slice(i, gt + 1);
    let type = "mal-ecrite";
    if (/\\/.test(morceau)) type = "barre-inverse";
    else if (/^<\s*\/?\s*>$/.test(morceau)) type = "vide";
    else if (/^<\/\s+/.test(morceau)) type = "espace-apres-barre";
    else if (/^<\s+/.test(morceau)) type = "espace-apres-chevron";
    else if (/[“”«»„]/.test(morceau)) type = "guillemets-courbes";
    else if ((morceau.match(/"/g) || []).length % 2 === 1) type = "guillemet-seul";
    return { type, start: i, end: gt + 1, morceau, reprise: gt + 1 };
  }

  /* ---------- Outils de lecture ---------- */

  function textOf(el) {
    if (!el) return "";
    if (el.type === "text") return el.text;
    return el.children.map(textOf).join("");
  }
  const propre = (s) => s.replace(/\s+/g, " ").trim();
  function normaliser(s) {
    return s
      .normalize("NFD")
      .replace(/[̀-ͯ]/g, "")
      .replace(/[’‘`´]/g, "'")
      .toLowerCase()
      .replace(/[^a-z0-9']+/g, " ")
      .trim();
  }
  function extrait(txt, max) {
    const t = propre(txt);
    return t.length > max ? t.slice(0, max - 1) + "…" : t;
  }
  const ligne = (T, pos) => T.src.slice(0, pos).split("\n").length;
  const ouv = (nom) => "<" + nom + ">";
  const ferm = (nom) => "</" + nom + ">";
  const parNom = (T, nom) => T.elements.filter((e) => e.name === nom);
  const titresDe = (T) => T.elements.filter((e) => TITRES.has(e.name));
  const dans = (el, nom) => {
    for (let p = el.parent; p; p = p.parent) if (p.name === nom) return true;
    return false;
  };
  // Plage d'un texte sans ses espaces autour.
  function plageTexte(t) {
    const avant = t.text.length - t.text.replace(/^\s+/, "").length;
    const apres = t.text.length - t.text.replace(/\s+$/, "").length;
    return [t.start + avant, t.end - apres];
  }
  // Textes posés directement dans le document, hors de toute balise,
  // découpés ligne par ligne : chaque ligne du ticket est repérée à part.
  function textesLibres(T) {
    const lignes = [];
    T.textes
      .filter((t) => t.parent === T.racine && t.text.trim())
      .forEach((t) => {
        let pos = t.start;
        t.text.split("\n").forEach((morceau) => {
          if (morceau.trim()) lignes.push({ type: "text", text: morceau, start: pos, end: pos + morceau.length, parent: t.parent });
          pos += morceau.length + 1;
        });
      });
    return lignes;
  }

  // Cherche où se trouve un texte attendu (dans une balise ou hors balise).
  function trouverTexte(T, aiguille, exclure) {
    const n = normaliser(aiguille);
    const candidats = T.elements.filter(
      (e) => !(exclure && (exclure(e) || anc(e, exclure))) && normaliser(textOf(e)).includes(n)
    );
    const profonds = candidats.filter((e) => !e.children.some((k) => k.type === "el" && candidats.includes(k)));
    const libre = textesLibres(T).find((t) => normaliser(t.text).includes(n));
    const el = profonds[0];
    if (el && libre) return el.start < libre.start ? { el } : { texte: libre };
    if (el) return { el };
    if (libre) return { texte: libre };
    return null;
  }
  function anc(e, pred) {
    for (let p = e.parent; p; p = p.parent) if (p.type === "el" && pred(p)) return true;
    return false;
  }

  /* =========================================================
     3. Messages d'erreur
     Les passages `entre accents graves` s'affichent comme du code.
     ========================================================= */

  const rate = (titre, corps, plage, extra) => ({ ok: false, titre, corps, plage, extra: extra || "" });

  function messageSyntaxe(T, e) {
    const L = ligne(T, e.start);
    const m = extrait(e.morceau || "", 36);
    switch (e.type) {
      case "barre-inverse":
        return rate(
          `Ligne ${L} : mauvaise barre dans la balise.`,
          "La fermeture s’écrit avec la barre oblique `/` (Maj + : sur un clavier AZERTY), pas la barre inverse `\\`. Exemple : `</h1>`.",
          [e.start, e.end]
        );
      case "sans-fermeture":
        return rate(
          `Ligne ${L} : une balise n’est pas terminée.`,
          `Le morceau \`${m}\` commence par < mais aucun > ne le termine. Ajoute > juste après le nom de la balise, comme dans \`<h2>\`.`,
          [e.start, e.end]
        );
      case "sans-ouverture":
        return rate(
          `Ligne ${L} : il manque un chevron <.`,
          `Le morceau \`${m}\` se termine par > mais ne commence pas par <. Ajoute < devant pour obtenir une balise complète.`,
          [e.start, e.end]
        );
      case "vide":
        return rate(`Ligne ${L} : une balise est vide.`, `\`${m}\` ne contient aucun nom. Écris le nom de la balise entre < et >, par exemple \`<p>\`.`, [e.start, e.end]);
      case "espace-apres-barre":
      case "espace-apres-chevron":
      case "espace-nom":
        return rate(
          `Ligne ${L} : un espace s’est glissé dans la balise.`,
          `Dans \`${m}\`, colle le nom de la balise au chevron et à la barre : \`${m.replace(/\s+/g, "")}\`.`,
          [e.start, e.end]
        );
      case "guillemets-courbes":
        return rate(
          `Ligne ${L} : ces guillemets ne conviennent pas.`,
          `Dans \`${m}\`, la valeur doit être entre guillemets droits \`"\` (touche 3 du clavier AZERTY), pas entre « » ni “ ”.`,
          [e.start, e.end]
        );
      case "guillemet-seul":
        return rate(
          `Ligne ${L} : il manque un guillemet.`,
          `Dans \`${m}\`, la valeur doit être entourée de deux guillemets droits, un avant et un après : \`id="regles"\`.`,
          [e.start, e.end]
        );
      case "fermeture-seule":
        if (T.elements.some((x) => x.name === e.nom && x.start > e.start)) {
          return rate(
            `Ligne ${L} : les balises sont inversées.`,
            `\`${e.morceau}\` arrive avant \`${ouv(e.nom)}\`. La balise d’ouverture se place au début du texte, la fermeture à la fin.`,
            [e.start, e.end]
          );
        }
        return rate(
          `Ligne ${L} : \`${e.morceau}\` ne ferme rien.`,
          `Aucune balise \`${ouv(e.nom)}\` n’est ouverte avant. Ajoute \`${ouv(e.nom)}\` au début du texte concerné, ou retire \`${e.morceau}\`.`,
          [e.start, e.end]
        );
      default:
        return rate(`Ligne ${L} : une balise est mal écrite.`, `Relis \`${m}\` : une balise s’écrit \`<nom>\` ou \`<nom attribut="valeur">\`.`, [e.start, e.end]);
    }
  }

  function messageElement(T, el) {
    const e = el.err;
    const L = ligne(T, el.start);
    const tag = el.raw || ouv(el.name);
    // Une balise restée ouverte avale les lignes suivantes : on cite sa première ligne.
    const contenu = extrait(textOf(el).split("\n").find((x) => x.trim()) || "", 40);
    switch (e.type) {
      case "inconnue": {
        const n = el.name;
        let conseil = "Vérifie son orthographe.";
        if (/^(titre|title|t1|head|titreprincipal)$/.test(n)) conseil = "Les balises sont des abréviations anglaises : le titre principal s’écrit `<h1>` (heading 1).";
        else if (/^(soustitre|subtitle|st|t2|stitre)$/.test(n)) conseil = "Un sous-titre s’écrit `<h2>`.";
        else if (/^(liste|list|puces|lst)$/.test(n)) conseil = "Une liste à puces s’écrit `<ul>`, et chaque élément `<li>`.";
        else if (/^(puce|item|element|regle|elem)$/.test(n)) conseil = "Chaque élément d’une liste s’écrit `<li>`.";
        else if (/^(lien|ancre|href)$/.test(n)) conseil = "Un lien s’écrit `<a href=\"…\">`.";
        else if (/^(paragraphe|para|texte|phrase)$/.test(n)) conseil = "Un paragraphe s’écrit `<p>`.";
        return rate(`Ligne ${L} : la balise \`${ouv(n)}\` n’existe pas en HTML.`, conseil, [el.start, el.openEnd]);
      }
      case "rouverte": {
        const suiv = e.suivante;
        if (suiv && TITRES.has(el.name) && !textOf(suiv).trim()) {
          return rate(
            `Ligne ${ligne(T, suiv.start)} : tu as écrit deux fois \`${ouv(el.name)}\`.`,
            `La seconde balise doit refermer le titre : ajoute une barre oblique pour obtenir \`${ferm(el.name)}\`.`,
            [suiv.start, suiv.openEnd]
          );
        }
        if (el.name === "li") {
          return rate(
            `Ligne ${L} : la règle « ${contenu} » n’est pas fermée.`,
            "Un nouveau `<li>` commence avant que le précédent soit fermé. Ajoute `</li>` à la fin de cette règle.",
            [el.start, el.end]
          );
        }
        return rate(
          `Ligne ${L} : \`${tag}\` n’est pas fermée.`,
          `Une nouvelle balise \`${ouv(el.name)}\` commence avant la fermeture de la précédente. Ajoute \`${ferm(el.name)}\` après « ${contenu} ».`,
          [el.start, el.end]
        );
      }
      case "melange":
        return rate(
          `Ligne ${L} : la balise s’ouvre avec \`${ouv(el.name)}\` mais se ferme avec \`${ferm(e.ferme)}\`.`,
          `L’ouverture et la fermeture doivent porter le même nom. Remplace \`${ferm(e.ferme)}\` par \`${ferm(el.name)}\`, ou l’inverse.`,
          [el.start, e.posFin]
        );
      case "non-fermee-avant":
        return rate(
          `Ligne ${L} : \`${tag}\` n’est pas fermée.`,
          `Ajoute \`${ferm(el.name)}\` après « ${contenu} », avant \`${ferm(e.parentNom)}\`.`,
          [el.start, el.end]
        );
      case "non-fermee-avant-bloc":
        return rate(
          `Ligne ${L} : \`${tag}\` n’est jamais fermée.`,
          `Ajoute \`${ferm(el.name)}\` juste après « ${contenu} », avant la balise \`${ouv(e.suivanteNom)}\` qui suit.`,
          [el.start, el.end]
        );
      default:
        if (el.name === "ul" || el.name === "ol") {
          return rate(
            `Ligne ${L} : la liste \`${tag}\` n’est jamais fermée.`,
            `Ajoute \`${ferm(el.name)}\` sur une nouvelle ligne, après le dernier \`</li>\`.`,
            [el.start, el.openEnd]
          );
        }
        return rate(
          `Ligne ${L} : \`${tag}\` n’est jamais fermée.`,
          `Ajoute \`${ferm(el.name)}\` juste après « ${contenu || "son texte"} ».`,
          [el.start, el.openEnd],
          "L’aperçu peut sembler correct, car le navigateur devine la suite. Mais tout ce que tu écriras ensuite risque d’entrer dans cette balise."
        );
    }
  }

  // Explique où se trouve un texte attendu quand la bonne balise manque.
  function messagePlacement(T, trouve, libelle, voulu) {
    if (trouve.texte) {
      const [s, f] = plageTexte(trouve.texte);
      return rate(
        `Ligne ${ligne(T, s)} : « ${libelle} » n’est dans aucune balise.`,
        `Le navigateur l’affiche comme du texte simple. Entoure-le de \`${ouv(voulu)}\` et \`${ferm(voulu)}\`.`,
        [s, f]
      );
    }
    const el = trouve.el;
    const L = ligne(T, el.start);
    if (el.err && el.err.type === "inconnue") return messageElement(T, el);
    if (TITRES.has(el.name)) {
      const corps =
        voulu === "h1"
          ? `Le chiffre donne le niveau du titre. \`<h1>\` est le titre principal de la page : il n’y en a qu’un, et il s’affiche en plus grand. \`${ouv(el.name)}\` annonce une partie de la page, comme « Objet du portail » à l’étape suivante. Remplace ${el.name} par h1 dans les deux balises, \`${ouv(el.name)}\` et \`${ferm(el.name)}\`.`
          : el.name === "h1"
          ? "`<h1>` est réservé au titre principal, et il n’y en a qu’un par page. Pour un sous-titre, utilise `<h2>`."
          : `\`${ouv(el.name)}\` est un niveau de titre plus petit. Pour ce sous-titre, utilise \`<h2>\`.`;
      const titre =
        voulu === "h1"
          ? `Ligne ${L} : avec \`${ouv(el.name)}\`, « ${libelle} » devient un sous-titre, pas le titre principal.`
          : `Ligne ${L} : « ${libelle} » n’a pas le bon niveau de titre.`;
      return rate(titre, corps, [el.start, el.openEnd]);
    }
    if (el.name === "p") {
      return rate(
        `Ligne ${L} : « ${libelle} » est dans un paragraphe.`,
        `Avec \`<p>\`, le navigateur l’affiche comme du texte courant. Remplace \`<p>\` et \`</p>\` par \`${ouv(voulu)}\` et \`${ferm(voulu)}\`.`,
        [el.start, el.openEnd]
      );
    }
    return rate(
      `Ligne ${L} : « ${libelle} » est dans \`${ouv(el.name)}\`.`,
      `Ce texte doit être entouré de \`${ouv(voulu)}\` et \`${ferm(voulu)}\`.`,
      [el.start, el.openEnd]
    );
  }

  /* =========================================================
     4. Vérifications de chaque étape
     Chaque fonction renvoie null si l'étape est réussie,
     sinon un retour précis.
     ========================================================= */

  function siErreur(T, ...els) {
    for (const el of els) if (el && el.err) return messageElement(T, el);
    return null;
  }

  function verifierEtape1(T) {
    const h1s = parNom(T, "h1");
    if (!h1s.length) {
      if (!T.src.trim()) {
        return rate("La zone de code est vide.", `Écris le titre \`${TEXTE_TITRE}\`, puis entoure-le de \`<h1>\` et \`</h1>\`. Pour retrouver tout le texte du ticket, utilise « Recommencer l’atelier ».`);
      }
      const trouve = trouverTexte(T, "conditions", (e) => e.name === "a");
      if (T.src.indexOf("<") === -1 && T.src.indexOf(">") === -1) {
        return rate("Pas encore de balise.", "Pour l’instant, c’est du texte simple. Ajoute `<h1>` tout au début, avant le premier mot.", [0, 0]);
      }
      if (trouve) return messagePlacement(T, trouve, extrait(textOf(trouve.el || trouve.texte), 40), "h1");
      return rate("Ta page n’a pas encore de titre principal.", `Écris \`${TEXTE_TITRE}\` en haut de ton code et entoure-le de \`<h1>\` et \`</h1>\`.`);
    }
    const h1 = h1s[0];
    const e = siErreur(T, h1);
    if (e) return e;
    if (h1s.length > 1) {
      const autre = h1s[1];
      return rate(
        `Ligne ${ligne(T, autre.start)} : un deuxième titre principal.`,
        `Une page n’a qu’un seul \`<h1>\` : il est déjà utilisé ligne ${ligne(T, h1.start)}. Pour un sous-titre, utilise \`<h2>\`.`,
        [autre.start, autre.openEnd]
      );
    }
    if (!textOf(h1).trim()) {
      return rate(
        `Ligne ${ligne(T, h1.start)} : le titre est vide.`,
        "Les balises sont bien écrites, mais il n’y a rien entre elles. Place ton texte entre `<h1>` et `</h1>`.",
        [h1.start, h1.end]
      );
    }
    // Texte resté collé au titre, sur la même ligne.
    const freres = h1.parent.children;
    const idx = freres.indexOf(h1);
    const avant = freres[idx - 1];
    const apres = freres[idx + 1];
    if (avant && avant.type === "text" && avant.text.split("\n").pop().trim()) {
      const brut = avant.text.split("\n").pop();
      const morceau = brut.trim();
      const s = avant.end - brut.length + (brut.length - brut.trimStart().length);
      const f = avant.end - (brut.length - brut.trimEnd().length);
      return rate(
        `Ligne ${ligne(T, h1.start)} : « ${extrait(morceau, 30)} » est resté avant le titre.`,
        "Ce texte est en dehors de `<h1>`. Déplace `<h1>` tout au début du titre pour l’entourer en entier.",
        [s, f]
      );
    }
    if (apres && apres.type === "text" && apres.text.split("\n")[0].trim()) {
      const brut = apres.text.split("\n")[0];
      const morceau = brut.trim();
      const s = apres.start + (brut.length - brut.trimStart().length);
      const f = apres.start + brut.trimEnd().length;
      return rate(
        `Ligne ${ligne(T, h1.end)} : « ${extrait(morceau, 30)} » est resté après le titre.`,
        "Ce texte est en dehors de `<h1>`. Déplace `</h1>` tout à la fin du titre.",
        [s, f]
      );
    }
    const premierTitre = titresDe(T)[0];
    if (premierTitre !== h1) {
      return rate(
        `Ligne ${ligne(T, h1.start)} : le titre principal n’est pas en tête.`,
        `« ${extrait(textOf(premierTitre), 30)} » (ligne ${ligne(T, premierTitre.start)}) est placé au-dessus. Remonte \`<h1>\` pour qu’il soit le premier titre de la page.`,
        [h1.start, h1.end]
      );
    }
    T.ctx.h1 = h1;
    return null;
  }

  const estObjet = (e) => e.name === "h2" && normaliser(textOf(e)).includes("objet");
  const estRegles = (e) => e.name === "h2" && normaliser(textOf(e)).includes("regle");

  function titreSuivant(T, el) {
    return titresDe(T).find((h) => h.start > el.start) || null;
  }
  function entre(T, el, nom) {
    const borne = titreSuivant(T, el);
    return T.elements.find((e) => e.name === nom && e.start > el.start && (!borne || e.start < borne.start)) || null;
  }

  function verifierEtape2(T) {
    const h1 = parNom(T, "h1")[0];
    const objet = T.elements.find(estObjet);
    if (!objet) {
      const trouve = trouverTexte(T, TEXTE_OBJET[0], (e) => e.name === "a") || trouverTexte(T, "objet", (e) => e.name === "a");
      if (trouve) return messagePlacement(T, trouve, extrait(textOf(trouve.el || trouve.texte), 40), "h2");
      const autre = parNom(T, "h2").find((h) => !estRegles(h));
      if (autre && !textOf(autre).trim()) {
        return rate(
          `Ligne ${ligne(T, autre.start)} : ce sous-titre est vide.`,
          "Il n’y a rien entre `<h2>` et `</h2>`. Écris « Objet du portail » entre les deux balises.",
          [autre.start, autre.end]
        );
      }
      if (autre) {
        return rate(
          `Ligne ${ligne(T, autre.start)} : ce sous-titre n’annonce pas l’objet du portail.`,
          `Ton \`<h2>\` dit « ${extrait(textOf(autre), 30)} ». Pour cette étape, il doit annoncer « Objet du portail ».`,
          [autre.start, autre.end]
        );
      }
      return rate(
        "Il manque le sous-titre « Objet du portail ».",
        "Sous ton titre principal, écris « Objet du portail » sur une nouvelle ligne et entoure-le de `<h2>` et `</h2>`. Le texte est rappelé dans la consigne.",
        h1 ? [h1.end, h1.end] : null
      );
    }
    const e = siErreur(T, objet);
    if (e) return e;
    if (h1 && objet.start < h1.start) {
      return rate(
        `Ligne ${ligne(T, objet.start)} : le sous-titre est au-dessus du titre principal.`,
        `Déplace « ${extrait(textOf(objet), 30)} » sous la ligne \`<h1>\`.`,
        [objet.start, objet.end]
      );
    }
    if (normaliser(textOf(objet)).split(" ").length > 6) {
      return rate(
        `Ligne ${ligne(T, objet.start)} : ta phrase est dans le sous-titre.`,
        "Ferme le sous-titre avec `</h2>` juste après « Objet du portail », puis mets la phrase dans `<p>` et `</p>`.",
        [objet.start, objet.end]
      );
    }
    const p = entre(T, objet, "p");
    if (!p) {
      const borne = titreSuivant(T, objet);
      const libre = textesLibres(T).find((t) => t.start >= objet.end && (!borne || t.start < borne.start));
      if (libre) {
        const [s, f] = plageTexte(libre);
        return rate(
          `Ligne ${ligne(T, s)} : la phrase n’est dans aucune balise.`,
          `« ${extrait(libre.text, 40)} » doit être entourée de \`<p>\` et \`</p>\` : tape \`<p>\` juste avant et \`</p>\` juste après le point final.`,
          [s, f]
        );
      }
      const ailleurs = parNom(T, "p")[0];
      if (ailleurs && ailleurs.start < objet.start) {
        return rate(
          `Ligne ${ligne(T, ailleurs.start)} : ton paragraphe est au-dessus du sous-titre.`,
          `Place la ligne \`<p>\` juste sous « ${extrait(textOf(objet), 30)} » : la phrase explique ce sous-titre.`,
          [ailleurs.start, ailleurs.end]
        );
      }
      return rate(
        "Il manque la phrase qui décrit le portail.",
        `Sous « ${extrait(textOf(objet), 30)} », écris la phrase du ticket, « ${TEXTE_OBJET[1]} », entourée de \`<p>\` et \`</p>\`.`,
        [objet.end, objet.end]
      );
    }
    const e2 = siErreur(T, p);
    if (e2) return e2;
    const texte = propre(textOf(p));
    const L = ligne(T, p.start);
    if (texte.split(" ").filter((m) => /[a-zà-ÿ]/i.test(m)).length < 4) {
      return rate(
        `Ligne ${L} : ton paragraphe est très court.`,
        `« ${extrait(texte, 30) || "…"} » : il faut une phrase complète qui explique à quoi sert le portail, comme celle du ticket.`,
        [p.start, p.end]
      );
    }
    const phrases = texte.split(/[.!?…]+(?:\s+|$)/).filter((x) => /[a-zà-ÿ]/i.test(x));
    if (phrases.length > 1) {
      return rate(
        `Ligne ${L} : ton paragraphe contient ${phrases.length} phrases.`,
        "Ici, une seule phrase suffit. Garde la plus utile pour le visiteur.",
        [p.start, p.end]
      );
    }
    T.ctx.objet = objet;
    T.ctx.p = p;
    return null;
  }

  function verifierEtape3(T) {
    const regles = T.elements.find(estRegles);
    const objet = T.elements.find(estObjet);
    if (!regles) {
      const exclure = (e) => e.name === "a" || e.name === "li" || e.name === "ul";
      const trouve = trouverTexte(T, TEXTE_REGLES[0], exclure) || trouverTexte(T, "regles", exclure);
      if (trouve) return messagePlacement(T, trouve, extrait(textOf(trouve.el || trouve.texte), 40), "h2");
      const autre = parNom(T, "h2").find((h) => h !== objet);
      if (autre && !textOf(autre).trim()) {
        return rate(
          `Ligne ${ligne(T, autre.start)} : ce sous-titre est vide.`,
          "Il n’y a rien entre `<h2>` et `</h2>`. Écris « Règles d’utilisation » entre les deux balises.",
          [autre.start, autre.end]
        );
      }
      if (autre) {
        return rate(
          `Ligne ${ligne(T, autre.start)} : ce sous-titre n’annonce pas les règles.`,
          `Ton \`<h2>\` dit « ${extrait(textOf(autre), 30)} ». Pour cette étape, il doit annoncer « Règles d’utilisation ».`,
          [autre.start, autre.end]
        );
      }
      return rate(
        "Il manque le sous-titre « Règles d’utilisation ».",
        "Sous l’objet du portail, écris « Règles d’utilisation » sur une nouvelle ligne, entouré de `<h2>` et `</h2>`. Le texte est rappelé dans la consigne."
      );
    }
    const e = siErreur(T, regles);
    if (e) return e;
    const repere = T.elements.find((x) => x.name === "p" && objet && x.start > objet.start) || objet;
    if (repere && regles.start < repere.start) {
      return rate(
        `Ligne ${ligne(T, regles.start)} : les règles sont au-dessus de l’objet du portail.`,
        `Déplace « ${extrait(textOf(regles), 30)} » et sa liste sous le paragraphe de l’objet.`,
        [regles.start, regles.end]
      );
    }
    const borne = titreSuivant(T, regles);
    const liste =
      T.elements.find((x) => (x.name === "ul" || x.name === "ol") && x.start > regles.start && (!borne || x.start < borne.start)) || null;
    if (!liste) {
      const paras = T.elements.filter((x) => x.name === "p" && x.start > regles.start && (!borne || x.start < borne.start));
      if (paras.length) {
        const lignes = paras.map((x) => ligne(T, x.start));
        const ou = lignes.length > 1 ? `lignes ${lignes.slice(0, -1).join(", ")} et ${lignes[lignes.length - 1]}` : `ligne ${lignes[0]}`;
        return rate(
          `${ou[0].toUpperCase() + ou.slice(1)} : tes règles sont des paragraphes, pas une liste.`,
          "`<p>` sert à un texte suivi. Des règles sont une série d’éléments du même genre : elles vont dans une liste. Remplace chaque `<p>` par `<li>` et chaque `</p>` par `</li>`, puis entoure toutes les règles de `<ul>` et `</ul>`.",
          [paras[0].start, paras[paras.length - 1].end],
          "Structure attendue : `<ul>` sur une ligne, puis une ligne `<li>`…`</li>` par règle, puis `</ul>`."
        );
      }
      const lisSeuls = T.elements.filter((x) => x.name === "li" && !dans(x, "ul") && !dans(x, "ol"));
      if (lisSeuls.length) {
        const a = lisSeuls[0];
        const b = lisSeuls[lisSeuls.length - 1];
        return rate(
          `Ligne ${ligne(T, a.start)} : tes règles ne sont dans aucune liste.`,
          "Les `<li>` doivent être rangés dans une liste. Écris `<ul>` avant le premier `<li>` et `</ul>` après le dernier `</li>`.",
          [a.start, b.end]
        );
      }
      const libre = textesLibres(T).find((t) => t.start >= regles.end && (!borne || t.start < borne.start));
      if (libre) {
        const [s, f] = plageTexte(libre);
        return rate(
          `Ligne ${ligne(T, s)} : tes règles ne sont pas encore en liste.`,
          `« ${extrait(libre.text, 36)} » n’est dans aucune balise. Entoure chaque règle de \`<li>\` et \`</li>\`, puis toute la liste de \`<ul>\` et \`</ul>\`.`,
          [s, f]
        );
      }
      const avant = T.elements.find((x) => x.name === "ul");
      if (avant) {
        return rate(
          `Ligne ${ligne(T, avant.start)} : ta liste est au-dessus de « ${extrait(textOf(regles), 30)} ».`,
          "Déplace toute la liste, de `<ul>` à `</ul>`, juste sous le sous-titre.",
          [avant.start, avant.end]
        );
      }
      return rate(
        "Il manque la liste des règles.",
        `Sous « ${extrait(textOf(regles), 30)} », écris au moins deux règles dans \`<li>\`, toutes entourées de \`<ul>\` et \`</ul>\`.`,
        [regles.end, regles.end]
      );
    }
    if (liste.name === "ol") {
      return rate(
        `Ligne ${ligne(T, liste.start)} : \`<ol>\` crée une liste numérotée.`,
        "Ces règles n’ont pas d’ordre : utilise une liste à puces, `<ul>` et `</ul>`.",
        [liste.start, liste.openEnd]
      );
    }
    const e2 = siErreur(T, liste);
    if (e2) return e2;
    const lis = liste.children.filter((k) => k.type === "el" && k.name === "li");
    const e3 = siErreur(T, ...lis);
    if (e3) return e3;
    const texteLibre = liste.children.find((k) => k.type === "text" && k.text.trim());
    if (texteLibre) {
      const [s, f] = plageTexte(texteLibre);
      return rate(
        `Ligne ${ligne(T, s)} : « ${extrait(texteLibre.text, 30)} » est dans la liste, mais hors de \`<li>\`.`,
        "Dans une liste, chaque règle doit être entourée de `<li>` et `</li>`.",
        [s, f]
      );
    }
    const intrus = liste.children.find((k) => k.type === "el" && k.name !== "li");
    if (intrus) {
      return rate(
        `Ligne ${ligne(T, intrus.start)} : \`${ouv(intrus.name)}\` n’a pas sa place directement dans \`<ul>\`.`,
        "Une liste ne contient que des `<li>`. Remplace cette balise par `<li>`.",
        [intrus.start, intrus.openEnd]
      );
    }
    if (lis.length < 2) {
      return rate(
        `Ligne ${ligne(T, liste.start)} : ta liste ne contient ${lis.length ? "qu’une règle" : "aucune règle"}.`,
        "Ajoute au moins deux règles, chacune sur sa ligne entre `<li>` et `</li>`.",
        [liste.start, liste.end]
      );
    }
    const vide = lis.find((li) => !textOf(li).trim());
    if (vide) {
      return rate(`Ligne ${ligne(T, vide.start)} : cette règle est vide.`, "Écris une règle entre `<li>` et `</li>`, ou retire cette ligne.", [vide.start, vide.end]);
    }
    T.ctx.regles = regles;
    T.ctx.liste = liste;
    T.ctx.lis = lis;
    return null;
  }

  function verifierEtape4(T) {
    const regles = T.elements.find(estRegles);
    if (!regles) return rate("Il manque le titre « Règles d’utilisation ».", "Termine d’abord l’étape 3 : le lien a besoin de ce titre comme destination.");
    T.ctx.regles = regles;
    const nomRegles = extrait(textOf(regles), 40);
    const liens = parNom(T, "a");
    const lien = liens.find((a) => a.attrs.href != null) || liens[0] || null;
    const idTitre = regles.attrs.id;
    const L = ligne(T, regles.start);

    // La destination : l'identifiant du titre.
    if (idTitre === undefined || idTitre === null || idTitre === "") {
      const ailleurs = T.elements.find((x) => x !== regles && x.attrs.id && normaliser(x.attrs.id) === "regles");
      if (ailleurs) {
        return rate(
          `Ligne ${ligne(T, ailleurs.start)} : \`id="${ailleurs.attrs.id}"\` est posé sur \`${ouv(ailleurs.name)}\`.`,
          `Déplace-le dans la balise ouvrante du titre « ${nomRegles} », ligne ${L} : \`<h2 id="regles">\`.`,
          [ailleurs.start, ailleurs.openEnd]
        );
      }
      if (lien && lien.attrs.href && lien.attrs.href.startsWith("#")) {
        const cherche = lien.attrs.href.slice(1);
        return rate(
          `Ton lien cherche #${cherche}.`,
          `Ajoute \`id="${cherche}"\` au titre qu’il doit rejoindre : la balise \`<h2>\` de « ${nomRegles} », ligne ${L}.`,
          [regles.start, regles.openEnd]
        );
      }
      if (idTitre === "" || idTitre === null) {
        return rate(`Ligne ${L} : l’attribut \`id\` n’a pas de valeur.`, "Écris le nom entre guillemets : `<h2 id=\"regles\">`.", [regles.start, regles.openEnd]);
      }
      return rate(
        `Ligne ${L} : le titre « ${nomRegles} » n’a pas encore d’identifiant.`,
        "Dans sa balise ouvrante, ajoute un espace puis `id=\"regles\"`, juste avant le `>` : `<h2 id=\"regles\">`.",
        [regles.start, regles.openEnd]
      );
    }
    if (/\s/.test(idTitre)) {
      return rate(
        `Ligne ${L} : l’identifiant contient un espace.`,
        `Un \`id\` est un seul mot : remplace \`id="${idTitre}"\` par \`id="${idTitre.trim().replace(/\s+/g, "-")}"\`.`,
        [regles.start, regles.openEnd]
      );
    }

    // Le lien.
    if (!lien) {
      const premierH2 = parNom(T, "h2")[0];
      const libre = textesLibres(T).find((t) => !premierH2 || t.start < premierH2.start);
      if (libre) {
        const [s, f] = plageTexte(libre);
        return rate(
          `Ligne ${ligne(T, s)} : « ${extrait(libre.text, 30)} » n’est pas encore un lien.`,
          `Entoure ce texte de \`<a href="#${idTitre}">\` et \`</a>\`.`,
          [s, f]
        );
      }
      return rate(
        "Il manque le lien vers les règles.",
        `Tout en haut de ton code, écris \`<a href="#${idTitre}">${TEXTE_LIEN}</a>\`. Le texte du lien est rappelé dans la consigne.`,
        [0, 0]
      );
    }
    const e = siErreur(T, lien);
    if (e) return e;
    const LL = ligne(T, lien.start);
    const href = lien.attrs.href;
    if (href === undefined) {
      return rate(
        `Ligne ${LL} : ton lien n’a pas de destination.`,
        `Dans la balise \`<a>\`, ajoute l’attribut \`href="#${idTitre}"\` : \`<a href="#${idTitre}">\`.`,
        [lien.start, lien.openEnd]
      );
    }
    if (href === null || href.trim() === "" || href.trim() === "#") {
      return rate(
        `Ligne ${LL} : l’attribut \`href\` est vide.`,
        `Écris la destination entre les guillemets : \`href="#${idTitre}"\`.`,
        [lien.start, lien.openEnd]
      );
    }
    const h = href.trim();
    if (!h.startsWith("#")) {
      if (normaliser(h) === normaliser(idTitre)) {
        return rate(
          `Ligne ${LL} : il manque # devant ${h}.`,
          `Le # dit au navigateur de chercher dans la même page. Écris \`href="#${idTitre}"\`.`,
          [lien.start, lien.openEnd]
        );
      }
      return rate(
        `Ligne ${LL} : ton lien mène vers une autre adresse, « ${extrait(h, 30)} ».`,
        `Pour rejoindre un titre de cette page, écris \`href="#${idTitre}"\`.`,
        [lien.start, lien.openEnd]
      );
    }
    const cherche = h.slice(1);
    if (cherche !== idTitre) {
      let pourquoi = "Les deux mots doivent être identiques, lettre pour lettre.";
      if (cherche.toLowerCase() === idTitre.toLowerCase()) pourquoi = "Les majuscules comptent : écris-les de la même façon dans les deux.";
      else if (normaliser(cherche) === normaliser(idTitre)) pourquoi = "Les accents comptent : écris le mot de la même façon dans les deux, de préférence sans accent.";
      else if (cherche.replace(/\s/g, "") === idTitre) pourquoi = "Retire l’espace après le #.";
      const autre = T.elements.find((x) => x.attrs.id === cherche);
      if (!autre) {
        return rate(
          `Ton lien cherche #${cherche}, mais le titre porte id="${idTitre}".`,
          `Ligne ${LL}, \`href="${href}"\` ; ligne ${L}, \`id="${idTitre}"\`. ${pourquoi}`,
          [lien.start, lien.openEnd]
        );
      }
    }

    // Vérification réelle : on demande au navigateur où mène le lien.
    const doc = new DOMParser().parseFromString(T.src, "text/html");
    const lienDom = Array.from(doc.querySelectorAll("a[href]")).find((a) => a.getAttribute("href") === href);
    let cible = null;
    try {
      cible = doc.getElementById(decodeURIComponent(cherche));
    } catch (_) {
      cible = doc.getElementById(cherche);
    }
    if (!lienDom || !cible) {
      return rate(
        `Ton lien cherche #${cherche}.`,
        `Ajoute \`id="${cherche}"\` au titre qu’il doit rejoindre : la balise \`<h2>\` de « ${nomRegles} », ligne ${L}.`,
        [regles.start, regles.openEnd]
      );
    }
    if (!(cible.tagName === "H2" && normaliser(cible.textContent).includes("regle"))) {
      const doublon = T.elements.find((x) => x.attrs.id === cherche);
      const Ld = doublon ? ligne(T, doublon.start) : "?";
      return rate(
        `Ton lien mène à « ${extrait(cible.textContent, 30)} », pas aux règles.`,
        `Le navigateur s’arrête à la première balise qui porte \`id="${cherche}"\` : \`${ouv(cible.tagName.toLowerCase())}\`, ligne ${Ld}. Un identifiant doit être unique : garde-le seulement sur le titre « ${nomRegles} ».`,
        doublon ? [doublon.start, doublon.openEnd] : null
      );
    }
    if (!textOf(lien).trim()) {
      return rate(
        `Ligne ${LL} : ton lien n’a pas de texte.`,
        `Sans texte, le visiteur ne voit rien sur quoi cliquer. Écris « ${TEXTE_LIEN} » entre \`<a href="${href}">\` et \`</a>\`.`,
        [lien.start, lien.end]
      );
    }
    const premierH2 = parNom(T, "h2")[0];
    if (premierH2 && lien.start > premierH2.start) {
      return rate(
        `Ligne ${LL} : ton lien est placé trop bas.`,
        `La recette demande ce lien en haut de page. Remonte la ligne \`<a href="${href}">\` au-dessus de « ${extrait(textOf(premierH2), 24)} », par exemple tout en haut.`,
        [lien.start, lien.end]
      );
    }
    T.ctx.cible = cherche;
    return null;
  }

  const VERIFS = [verifierEtape1, verifierEtape2, verifierEtape3, verifierEtape4];

  // Vérification complète au clic : tout ce qui précède l'étape compte aussi.
  function verifier(src, etape) {
    const T = analyser(src);
    if (T.erreurs.length) {
      const e = T.erreurs.slice().sort((a, b) => a.start - b.start)[0];
      return { res: messageSyntaxe(T, e), T };
    }
    for (let k = 0; k <= etape; k++) {
      const r = VERIFS[k](T);
      if (r) {
        if (k < etape) r.avant = k;
        return { res: r, T };
      }
    }
    const reste = T.elements.find((el) => el.err);
    if (reste) return { res: messageElement(T, reste), T };
    // Avant la dernière étape, la suite du ticket n'est pas encore balisée :
    // seul le texte situé avant la fin de l'étape en cours compte.
    const frontiere = etape < ETAPES.length - 1 ? [T.ctx.h1, T.ctx.p, T.ctx.liste][etape] : null;
    const libre = textesLibres(T).find((t) => !frontiere || t.start < frontiere.end);
    if (libre) {
      const [s, f] = plageTexte(libre);
      return {
        res: rate(
          `Ligne ${ligne(T, s)} : « ${extrait(libre.text, 30)} » n’est dans aucune balise.`,
          "Le navigateur l’affiche sans savoir ce que c’est. Entoure-le de la balise qui convient, par exemple `<p>` et `</p>` pour une phrase.",
          [s, f]
        ),
        T,
      };
    }
    const bravo = ETAPES[etape].bravo(T);
    const conseil = T.elements.some((el) => el.majuscules)
      ? "Le navigateur accepte les balises en majuscules, mais l’habitude est de les écrire en minuscules."
      : "";
    return { res: { ok: true, titre: bravo.titre, corps: bravo.corps, extra: conseil }, T };
  }

  // Progression : chaque étape est jugée sur le code tel qu'il est maintenant.
  function etatsReels(src) {
    const T = analyser(src);
    return VERIFS.map((f) => f(T) === null);
  }

  /* =========================================================
     5. État, sauvegarde et affichage
     ========================================================= */

  const $ = (id) => document.getElementById(id);
  const editeur = $("editeur");
  const apercu = $("apercu");
  const apercuEtat = $("apercu-etat");
  const retour = $("retour");
  const indice = $("indice");
  const btnIndice = $("btn-hint");

  const etatInitial = () => ({ code: TEXTE_DEPART, active: 0, atteinte: 0, validees: [false, false, false, false], indices: [0, 0, 0, 0] });
  let etat = etatInitial();
  let reussites = [false, false, false, false];
  let pageComplete = false;

  /* ---------- Sauvegarde locale ---------- */

  // Le stockage peut être bloqué (réglages stricts, navigation privée) :
  // l'atelier reste alors utilisable, sans sauvegarde.
  function testerStockage() {
    try {
      const k = CLE_STOCKAGE + "-test";
      window.localStorage.setItem(k, "1");
      window.localStorage.removeItem(k);
      return true;
    } catch (_) {
      return false;
    }
  }
  let stockageDispo = testerStockage();

  // Relit le brouillon en se méfiant de son contenu : il a pu être abîmé.
  function charger() {
    if (!stockageDispo) return false;
    let s;
    try {
      s = JSON.parse(window.localStorage.getItem(CLE_STOCKAGE) || "null");
    } catch (_) {
      return false;
    }
    if (!s || typeof s !== "object" || typeof s.code !== "string") return false;
    const entier = (v, max) => (Number.isInteger(v) && v >= 0 && v <= max ? v : 0);
    const e = etatInitial();
    // Un brouillon jamais modifié de l'ancienne version reprend le texte du ticket ;
    // un brouillon personnalisé est gardé tel quel, même avec l'ancien thème.
    departMisAJour = normaliser(s.code) === ANCIEN_DEPART;
    e.code = departMisAJour ? TEXTE_DEPART : s.code;
    ancienTheme = /\b(club|soirees?|jeux|joueurs)\b/.test(normaliser(e.code));
    e.atteinte = entier(s.atteinte, ETAPES.length - 1);
    e.active = Math.min(entier(s.active, ETAPES.length - 1), e.atteinte);
    e.validees = ETAPES.map((_, i) => Array.isArray(s.validees) && s.validees[i] === true);
    e.indices = ETAPES.map((x, i) => (Array.isArray(s.indices) ? entier(s.indices[i], x.indices.length) : 0));
    etat = e;
    return true;
  }

  function sauver() {
    if (!stockageDispo) return;
    try {
      window.localStorage.setItem(CLE_STOCKAGE, JSON.stringify(etat));
      if (etatSauvegarde !== "restaure" && etatSauvegarde !== "recommence") afficherSauvegarde("ok");
    } catch (_) {
      stockageDispo = false;
      afficherSauvegarde("indispo");
    }
  }

  function effacerBrouillon() {
    if (!stockageDispo) return;
    try {
      window.localStorage.removeItem(CLE_STOCKAGE);
    } catch (_) {
      /* rien à effacer */
    }
  }

  let etatSauvegarde = "";
  let ancienTheme = false;
  let departMisAJour = false;
  function afficherSauvegarde(quoi, n) {
    const el = $("sauvegarde");
    etatSauvegarde = quoi;
    el.className = "save-state" + (quoi === "indispo" ? " is-warning" : "");
    const textes = {
      ok: "Brouillon enregistré dans ce navigateur. Tu peux fermer l’onglet et reprendre plus tard.",
      restaure:
        `Brouillon retrouvé : tu reprends là où tu en étais, avec ${n} exercice${n > 1 ? "s" : ""} réussi${n > 1 ? "s" : ""} sur 4.` +
        (departMisAJour ? " La zone de code contient maintenant tout le texte du ticket WEB-042, prêt à baliser." : "") +
        (ancienTheme
          ? " Il reprend le texte d’une version précédente de l’atelier et reste valable tel quel. Pour repartir du texte du ticket, choisis « Recommencer l’atelier »."
          : ""),
      recommence: "Atelier recommencé : le brouillon précédent est effacé.",
      indispo: "Sauvegarde automatique indisponible dans ce navigateur. L’atelier fonctionne, mais ton code sera perdu si tu fermes l’onglet.",
    };
    el.textContent = textes[quoi] || "";
  }

  // Recalcule les exercices réussis à partir du code réel.
  function recalculer() {
    reussites = etatsReels(etat.code);
    for (let i = 0; i < ETAPES.length && reussites[i]; i++) {
      etat.validees[i] = true;
      etat.atteinte = Math.max(etat.atteinte, Math.min(i + 1, ETAPES.length - 1));
    }
    pageComplete = verifier(etat.code, ETAPES.length - 1).res.ok;
  }

  // Écrit un texte en transformant les passages `entre accents graves` en <code>.
  function remplir(el, txt) {
    el.textContent = "";
    String(txt).split("`").forEach((morceau, i) => {
      if (!morceau) return;
      if (i % 2) {
        const k = document.createElement("code");
        k.textContent = morceau;
        el.appendChild(k);
      } else el.appendChild(document.createTextNode(morceau));
    });
  }

  function statut(i) {
    if (etat.validees[i]) return reussites[i] ? "validee" : "a-revoir";
    if (i > etat.atteinte) return "a-venir";
    return i === etat.active ? "en-cours" : "a-faire";
  }
  const LIBELLES = { validee: "validée", "a-revoir": "à revoir", "a-venir": "à venir", "en-cours": "en cours", "a-faire": "à faire" };

  function afficherEtapes() {
    const ol = $("etapes");
    // La barre est reconstruite : on retient quel onglet avait le focus clavier.
    const focusAvant = Array.from(ol.querySelectorAll("button")).indexOf(document.activeElement);
    ol.textContent = "";
    ETAPES.forEach((e, i) => {
      const s = statut(i);
      const li = document.createElement("li");
      const b = document.createElement("button");
      b.type = "button";
      b.className = "step step-" + s + (i === etat.active ? " is-active" : "");
      b.disabled = s === "a-venir";
      if (i === etat.active) b.setAttribute("aria-current", "step");
      b.title = `Étape ${i + 1} : ${e.titre} (${LIBELLES[s]})`;
      b.innerHTML =
        `<span class="step-num" aria-hidden="true">${s === "validee" ? "✓" : s === "a-revoir" ? "!" : i + 1}</span>` +
        `<span class="sr-only">Étape ${i + 1} : ${e.court}, ${LIBELLES[s]}</span>`;
      b.addEventListener("click", () => ouvrirEtape(i, true));
      li.appendChild(b);
      ol.appendChild(li);
    });
    if (focusAvant >= 0) ol.querySelectorAll("button")[focusAvant].focus();
    const revoir = ETAPES.filter((_, i) => statut(i) === "a-revoir").length;
    $("progression").textContent =
      `Étape ${etat.active + 1} sur 4 · ${ETAPES[etat.active].titre}` + (revoir ? ` · ${revoir} à revoir` : "");
    // Page complète : la livraison passe devant, la vérification devient secondaire.
    $("livraison").hidden = !pageComplete;
    $("btn-check").className = "btn " + (pageComplete ? "btn-secondary" : "btn-primary");
    afficherTicket();
  }

  // Le ticket suit la progression : retour de recette à l'étape 4, mission du moment.
  function afficherTicket() {
    $("mission").textContent = (pageComplete ? LIVRAISON : ETAPES[etat.active]).mission;
    $("recette").hidden = !(etat.active === ETAPES.length - 1 || pageComplete);
  }

  function afficherConsigne() {
    const e = ETAPES[etat.active];
    $("etape-titre").textContent = e.titre;
    $("etape-notion").innerHTML = e.notion;
    $("etape-consigne").innerHTML = e.consigne.map((x) => `<li>${x}</li>`).join("");
    $("etape-exemple").innerHTML = e.exemple();

    afficherMatiere();
    afficherIndice();
  }

  // Le texte fourni : déjà dans le code (on le dit), ou absent (on propose de l'ajouter).
  function afficherMatiere() {
    const e = ETAPES[etat.active];
    const m = $("etape-matiere");
    if (e.matiere) {
      const code = normaliser(etat.code);
      const present = code.includes(normaliser(e.matiere.lignes[0]));
      // Un brouillon plus ancien peut contenir sa propre version de ce texte.
      const proche = !present && e.matiere.repere && code.includes(e.matiere.repere);
      const ou = e.matiere.ou === "debut" ? "au début de mon code" : "à la fin de mon code";
      const etatHtml = present
        ? `<p class="matiere-note">Ce texte est déjà dans ton code : il ne te reste qu’à ajouter les balises.</p>`
        : (proche
            ? `<p class="matiere-note">Ton code contient déjà ta propre version de ce passage : tu peux la baliser telle quelle, ou ajouter le texte du ticket.</p>`
            : `<p class="matiere-note">Ce texte n’est pas encore dans ton code.</p>`) +
          `<button type="button" class="btn btn-small" id="btn-matiere">Ajouter ce texte ${ou}</button>`;
      const cle = (present ? "1" : proche ? "2" : "0") + etat.active;
      if (m.dataset.cle === cle && !m.hidden) return;
      m.dataset.cle = cle;
      m.hidden = false;
      m.innerHTML =
        `<p class="matiere-titre">${e.matiere.source}</p>` +
        `<pre class="matiere-texte">${echapper(e.matiere.lignes.join("\n"))}</pre>` +
        (e.matiere.note ? `<p class="matiere-note">${e.matiere.note}</p>` : "") +
        etatHtml;
      if (!present) $("btn-matiere").addEventListener("click", () => insererMatiere(e.matiere));
    } else {
      m.dataset.cle = "";
      m.hidden = true;
      m.textContent = "";
    }
  }

  function insererMatiere(mat) {
    const bloc = mat.lignes.join("\n");
    const v = editeur.value;
    let debut;
    if (mat.ou === "debut") {
      editeur.value = bloc + (v.trim() ? "\n\n" + v.replace(/^\s+/, "") : "");
      debut = 0;
    } else {
      const base = v.replace(/\s+$/, "");
      editeur.value = base + (base ? "\n\n" : "") + bloc;
      debut = editeur.value.length - bloc.length;
    }
    // Curseur juste devant le texte ajouté, sans le sélectionner :
    // ce que l'élève tape ensuite s'insère devant au lieu de le remplacer.
    editeur.focus();
    editeur.setSelectionRange(debut, debut);
    surSaisie();
  }

  function ouvrirEtape(i, parClic) {
    if (i > etat.atteinte) return;
    etat.active = i;
    sauver();
    if (parClic) retour.hidden = true;
    afficherConsigne();
    afficherEtapes();
  }

  /* ---------- Nettoyage : seulement les balises et attributs enseignés ---------- */

  const PERMISES = { h1: ["id"], h2: ["id"], p: ["id"], ul: ["id"], li: ["id"], a: ["id", "href"] };
  // Balises retirées avec leur contenu (le reste est remplacé par son seul texte).
  const A_JETER = new Set([
    "script", "style", "template", "iframe", "frame", "object", "embed", "noscript", "svg", "math", "canvas",
    "textarea", "select", "option", "button", "input", "form", "img", "picture", "video", "audio", "source",
    "track", "title", "head", "meta", "link", "base",
  ]);

  // Analyse le code comme un navigateur, puis le recopie en ne gardant
  // que h1, h2, p, ul, li et a, avec id et href="#…".
  function nettoyer(code) {
    const source = new DOMParser().parseFromString(code, "text/html");
    const sortie = document.implementation.createHTMLDocument("");
    const ignores = new Set();
    const copier = (de, vers) => {
      de.childNodes.forEach((n) => {
        if (n.nodeType === Node.TEXT_NODE) {
          vers.appendChild(sortie.createTextNode(n.data));
          return;
        }
        if (n.nodeType !== Node.ELEMENT_NODE) return;
        const nom = n.localName;
        const permis = PERMISES[nom];
        if (!permis) {
          ignores.add(`<${nom}>`);
          if (!A_JETER.has(nom)) copier(n, vers);
          return;
        }
        const el = sortie.createElement(nom);
        for (const attr of Array.from(n.attributes)) {
          const v = attr.value;
          if (!permis.includes(attr.name)) ignores.add(`l’attribut ${attr.name}`);
          else if (attr.name === "href" && !v.trim().startsWith("#")) ignores.add(`href="${extrait(v, 20)}"`);
          else el.setAttribute(attr.name, attr.name === "href" ? v.trim() : v);
        }
        copier(n, el);
        vers.appendChild(el);
      });
    };
    copier(source.body, sortie.body);
    return { html: sortie.body.innerHTML, corps: sortie.body, ignores: Array.from(ignores) };
  }

  /* ---------- Aperçu ---------- */

  // Une vraie page de CGU : papier clair, texte composé, titres et liens nets.
  const SERIF = "Charter,'Bitstream Charter','Iowan Old Style','Palatino Linotype','Book Antiqua',Georgia,serif";
  const STYLE_APERCU = [
    `html{font-family:${SERIF};color:#23201b;background:#fffdf8;scroll-padding-top:14px}`,
    "@media (prefers-reduced-motion:no-preference){html{scroll-behavior:smooth}}",
    "body{margin:0;padding:1.1rem 1.6rem 1.6rem;line-height:1.6;font-size:17px;overflow-wrap:break-word}",
    "body>*{max-width:34em}",
    ".mention{margin:0 0 1.4rem;font:13px/1.3 system-ui,sans-serif;color:#6b655a}",
    "h1{font-size:1.75em;line-height:1.12;letter-spacing:-.01em;margin:.2em 0 .7em}",
    "h2{font-size:1.18em;line-height:1.25;margin:1.5em 0 .45em;padding-top:.65em;border-top:1px solid #e4ddd0}",
    "p{margin:.45em 0}",
    "ul{margin:.45em 0;padding-left:1.3em}",
    "li{margin:.15em 0}",
    "li::marker{color:#8a8172}",
    "a{color:#1f3fbf;text-decoration-thickness:1px;text-underline-offset:.18em}",
    "a:hover{text-decoration-thickness:2px}",
    "a:focus-visible{outline:3px solid #1f3fbf;outline-offset:3px;border-radius:2px}",
    ":target{background:#ffe45c;box-shadow:0 0 0 .3em #ffe45c;border-top-color:transparent}",
    // Lignes pâles : la suite imaginaire de la page. Elles occupent au moins
    // la hauteur de l'aperçu, pour qu'un clic sur un lien #… fasse toujours défiler.
    ".suite{margin-top:1.8rem;min-height:85vh;background:repeating-linear-gradient(to bottom,#efe9dd 0 8px,transparent 8px 22px) 0 0/80% 100% no-repeat}",
  ].join("");

  // L'aperçu ne peut rien charger ni exécuter : iframe sandbox sans scripts,
  // et une politique de sécurité qui n'autorise que les styles écrits ici.
  // <base href="about:srcdoc"> permet aux liens #… de rester dans l'aperçu.
  function construireApercu(htmlPropre) {
    return (
      '<!DOCTYPE html><html lang="fr"><head><meta charset="utf-8">' +
      "<meta http-equiv=\"Content-Security-Policy\" content=\"default-src 'none'; style-src 'unsafe-inline'\">" +
      '<base href="about:srcdoc">' +
      "<style>" + STYLE_APERCU + "</style></head><body>" +
      '<p class="mention">Exemple pédagogique de CGU</p>' +
      htmlPropre +
      '<div class="suite" aria-hidden="true"></div>' +
      "</body></html>"
    );
  }

  // Ce que le navigateur comprend du code, dit en mots simples.
  function decrire(propre) {
    const b = propre.corps;
    const n = (sel) => b.querySelectorAll(sel).length;
    const pluriel = (k, un, plusieurs) => `${k} ${k > 1 ? plusieurs : un}`;
    const morceaux = [];
    if (n("h1")) morceaux.push(pluriel(n("h1"), "titre principal", "titres principaux"));
    if (n("h2")) morceaux.push(pluriel(n("h2"), "sous-titre", "sous-titres"));
    if (n("p")) morceaux.push(pluriel(n("p"), "paragraphe", "paragraphes"));
    b.querySelectorAll("ul").forEach((ul) => morceaux.push(`une liste de ${pluriel(ul.querySelectorAll("li").length, "puce", "puces")}`));
    if (n("a")) morceaux.push(pluriel(n("a"), "lien", "liens"));

    let phrase;
    if (!b.textContent.trim() && !b.children.length) phrase = "La page est vide pour l’instant.";
    else if (!morceaux.length) phrase = "Le navigateur voit du texte simple, sans balise.";
    else phrase = "Le navigateur voit : " + morceaux.join(", ") + ".";

    const lien = b.querySelector('a[href^="#"]');
    if (lien) {
      const cherche = lien.getAttribute("href").slice(1);
      const cible = cherche ? b.ownerDocument.getElementById(cherche) : null;
      phrase += cible
        ? ` Le lien mène à « ${extrait(cible.textContent, 30)} ».`
        : ` Le lien cherche « ${cherche} », mais aucune balise ne porte id="${cherche}".`;
    }
    if (propre.ignores.length) {
      const liste = propre.ignores.slice(0, 4).join(", ") + (propre.ignores.length > 4 ? "…" : "");
      phrase += ` L’atelier n’affiche que les balises vues ici ; ignoré : ${liste}.`;
    }
    return phrase;
  }

  /* ---------- Export : cgu.html ---------- */

  // Même composition que l'aperçu : le fichier ressemble à ce que l'élève a vu.
  const STYLE_EXPORT = `
    html { scroll-padding-top: 1rem; }
    @media (prefers-reduced-motion: no-preference) { html { scroll-behavior: smooth; } }
    body {
      margin: 0;
      padding: 2.5rem 1.25rem 3rem;
      background: #fffdf8;
      color: #23201b;
      font-family: Charter, "Bitstream Charter", "Iowan Old Style", "Palatino Linotype", "Book Antiqua", Georgia, serif;
      font-size: 1.125rem;
      line-height: 1.65;
    }
    main { max-width: 36rem; margin: 0 auto; }
    .mention { margin: 0 0 1.75rem; font: 0.85rem/1.4 system-ui, sans-serif; color: #6b655a; }
    h1 { font-size: 2.1rem; line-height: 1.12; letter-spacing: -0.01em; margin: 0.2em 0 0.7em; }
    h2 { font-size: 1.3rem; line-height: 1.25; margin: 1.6em 0 0.5em; padding-top: 0.7em; border-top: 1px solid #e4ddd0; }
    p { margin: 0.5em 0; }
    ul { margin: 0.5em 0; padding-left: 1.3em; }
    li { margin: 0.2em 0; }
    li::marker { color: #8a8172; }
    a { color: #1f3fbf; text-decoration-thickness: 1px; text-underline-offset: 0.18em; }
    a:hover { text-decoration-thickness: 2px; }
    a:focus-visible { outline: 3px solid #1f3fbf; outline-offset: 3px; border-radius: 2px; }
    :target { background: #ffe45c; box-shadow: 0 0 0 0.3em #ffe45c; border-top-color: transparent; }
    .mot {
      max-width: 36rem;
      margin: 3.5rem auto 0;
      padding-top: 1.25rem;
      border-top: 1px solid #e4ddd0;
    }
    .mot p { margin: 0; }
    .mot-depart { font-size: 1.125rem; }
    .mot .mot-ps {
      margin-top: 0.6rem;
      padding-left: 1.5rem;
      font-style: italic;
      font-size: 1rem;
      color: #5c554a;
    }
    @media (max-width: 30rem) { body { padding: 1.5rem 1rem 2rem; } h1 { font-size: 1.7rem; } .mot { margin-top: 2.5rem; } .mot .mot-ps { padding-left: 1rem; } }
    @media print { body { padding: 0; background: #fff; } }`;

  // Petit mot réservé au fichier livré : il n'apparaît ni dans l'atelier ni dans
  // le brouillon. Il est ajouté ici, à chaque construction, donc une seule fois.
  const MOT_DE_FIN = ["Bonne continuation pour la suite !", "P.-S. Espérons que tu n'es pas d'HTML à faire chez hellowork !"];

  // Construit un document HTML complet et autonome : la page de CGU de l'élève,
  // sa mention pédagogique, puis le petit mot de fin.
  function genererPage(code) {
    const net = nettoyer(code);
    const h1 = net.corps.querySelector("h1");
    const titre = h1 && h1.textContent.trim() ? propre(h1.textContent) : TEXTE_TITRE;
    const contenu = net.html.trim().replace(/\n/g, "\n    ").replace(/[ \t]+$/gm, "");
    return `<!DOCTYPE html>
<html lang="fr">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>${echapper(titre)}</title>
  <style>${STYLE_EXPORT}
  </style>
</head>
<body>
  <main>
    <p class="mention">Exemple pédagogique de CGU</p>
    ${contenu}
  </main>
  <footer class="mot">
    <p class="mot-depart">${echapper(MOT_DE_FIN[0])}</p>
    <p class="mot-ps">${echapper(MOT_DE_FIN[1])}</p>
  </footer>
</body>
</html>
`;
  }

  function telecharger() {
    // On revérifie au moment du clic : le fichier reflète le code tel qu'il est.
    recalculer();
    if (!pageComplete) {
      afficherEtapes();
      return;
    }
    const fichier = new Blob([genererPage(editeur.value)], { type: "text/html;charset=utf-8" });
    const url = URL.createObjectURL(fichier);
    const a = document.createElement("a");
    a.href = url;
    a.download = "cgu.html";
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 2000);
    afficherRetour({
      ok: true,
      titre: "cgu.html est téléchargé.",
      corps: "Tu le trouveras dans ton dossier de téléchargements. Ouvre-le avec un double clic : la page s’affiche dans ton navigateur, et le sommaire mène bien aux règles. Il ne reste qu’à joindre le fichier au ticket WEB-042.",
    });
  }

  /* ---------- Saisie ---------- */

  // La zone de code grandit avec le texte, pour que tout reste visible.
  function ajusterHauteur() {
    editeur.style.height = "auto";
    editeur.style.height = editeur.scrollHeight + 4 + "px";
    numeroter();
  }

  // Numéros de ligne : une ligne de code peut occuper plusieurs lignes à l'écran,
  // on mesure donc chacune dans une copie invisible de l'éditeur.
  const gouttiere = $("gouttiere");
  const mesure = $("mesure");
  let ligneSignalee = 0;
  function numeroter() {
    // Même boîte que l'éditeur (padding compris) : les lignes se coupent au même endroit.
    mesure.style.width = editeur.clientWidth + "px";
    mesure.textContent = "";
    editeur.value.split("\n").forEach((l) => {
      const d = document.createElement("div");
      d.textContent = l || "\u200b";
      mesure.appendChild(d);
    });
    gouttiere.innerHTML = Array.from(mesure.children, (d, i) => {
      const cls = i + 1 === ligneSignalee ? ' class="signalee"' : "";
      return `<span${cls} style="height:${d.getBoundingClientRect().height}px">${i + 1}</span>`;
    }).join("");
  }
  window.addEventListener("resize", numeroter);
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(numeroter);

  function rafraichirApercu() {
    const propre = nettoyer(etat.code);
    apercu.srcdoc = construireApercu(propre.html);
    return propre;
  }

  let minuteur = null;
  function surSaisie() {
    etat.code = editeur.value;
    ligneSignalee = 0;
    ajusterHauteur();
    rafraichirApercu();
    retour.hidden = true;
    if (etatSauvegarde === "restaure" || etatSauvegarde === "recommence") etatSauvegarde = "";
    clearTimeout(minuteur);
    minuteur = setTimeout(actualiser, 150);
  }

  function actualiser() {
    recalculer();
    apercuEtat.textContent = decrire(nettoyer(etat.code));
    sauver();
    afficherEtapes();
    afficherMatiere();
  }

  /* ---------- Retour de vérification ---------- */

  function afficherRetour(res) {
    retour.hidden = false;
    retour.className = "feedback " + (res.ok ? "is-ok" : "is-error");
    retour.textContent = "";

    if (res.avant !== undefined) {
      const k = document.createElement("p");
      k.className = "feedback-step";
      k.textContent = `Ce point concerne l’étape ${res.avant + 1}, « ${ETAPES[res.avant].court.toLowerCase()} ».`;
      retour.appendChild(k);
    }
    const t = document.createElement("p");
    t.className = "feedback-title";
    remplir(t, res.titre);
    const corps = document.createElement("p");
    corps.className = "feedback-body";
    remplir(corps, res.corps);
    retour.append(t, corps);

    if (res.extra) {
      const x = document.createElement("p");
      x.className = "feedback-extra";
      remplir(x, res.extra);
      retour.appendChild(x);
    }

    ligneSignalee = !res.ok && res.plage ? editeur.value.slice(0, res.plage[0]).split("\n").length : 0;
    numeroter();
    if (!res.ok && res.plage) {
      const b = document.createElement("button");
      b.type = "button";
      b.className = "link-btn feedback-link";
      b.textContent = "Montrer l’endroit dans mon code";
      b.addEventListener("click", () => {
        editeur.focus();
        editeur.setSelectionRange(res.plage[0], Math.max(res.plage[0], res.plage[1]));
      });
      retour.appendChild(b);
    }

    if (res.suite !== undefined) {
      const a = document.createElement("a");
      a.href = "#consigne";
      a.className = "feedback-next";
      a.textContent = `Lire la consigne de l’étape ${res.suite + 1} : ${ETAPES[res.suite].titre.toLowerCase()}`;
      a.addEventListener("click", (ev) => {
        ev.preventDefault();
        const cible = $("consigne");
        cible.scrollIntoView({ block: "start" });
        cible.focus({ preventScroll: true });
      });
      retour.appendChild(a);
    }

    retour.classList.remove("is-fresh");
    void retour.offsetWidth;
    retour.classList.add("is-fresh");
  }

  function surVerification() {
    clearTimeout(minuteur);
    etat.code = editeur.value;
    actualiser();
    const k = etat.active;
    const { res } = verifier(editeur.value, k);
    if (res.ok) {
      etat.validees[k] = true;
      // Les étapes précédentes, vérifiées au passage, sont validées aussi.
      for (let i = 0; i < k; i++) etat.validees[i] = true;
      if (k < ETAPES.length - 1) {
        etat.atteinte = Math.max(etat.atteinte, k + 1);
        res.suite = k + 1;
        etat.active = k + 1;
        afficherConsigne();
      } else {
        res.extra = (res.extra ? res.extra + " " : "") + "Télécharge cgu.html avec le bouton au-dessus.";
      }
      sauver();
    }
    afficherEtapes();
    afficherRetour(res);
    if (res.ok && pageComplete) {
      const b = $("btn-download");
      b.focus({ preventScroll: true });
      $("livraison").scrollIntoView({ block: "nearest" });
    }
  }

  /* ---------- Indices ---------- */

  function afficherIndice() {
    const i = etat.active;
    const niveau = etat.indices[i] || 0;
    const liste = ETAPES[i].indices;
    btnIndice.textContent = niveau === 0 ? "Voir un indice" : niveau < liste.length ? "Voir un autre indice" : "Revoir le dernier indice";
    if (!niveau) {
      indice.hidden = true;
      return;
    }
    indice.hidden = false;
    $("indice-num").textContent = `Indice ${niveau} sur ${liste.length}`;
    remplir($("indice-texte"), liste[niveau - 1]);
  }

  btnIndice.addEventListener("click", () => {
    const i = etat.active;
    etat.indices[i] = Math.min((etat.indices[i] || 0) + 1, ETAPES[i].indices.length);
    sauver();
    afficherIndice();
  });

  /* ---------- Recommencer l'atelier ---------- */

  function recommencer() {
    effacerBrouillon();
    etat = etatInitial();
    editeur.value = etat.code;
    retour.hidden = true;
    ligneSignalee = 0;
    ajusterHauteur();
    rafraichirApercu();
    recalculer();
    apercuEtat.textContent = decrire(nettoyer(etat.code));
    afficherConsigne();
    afficherEtapes();
    if (stockageDispo) afficherSauvegarde("recommence");
    editeur.focus();
    editeur.setSelectionRange(0, 0);
  }

  const dialogue = $("dialogue-reset");
  $("btn-reset").addEventListener("click", () => {
    if (typeof dialogue.showModal === "function") {
      dialogue.returnValue = "";
      dialogue.showModal();
    } else if (window.confirm("Recommencer l’atelier ? Ton code et ta progression seront effacés de ce navigateur.")) {
      recommencer();
    }
  });
  // Échap ou « Annuler » ferment la fenêtre sans rien effacer.
  dialogue.addEventListener("close", () => {
    if (dialogue.returnValue === "effacer") recommencer();
  });

  /* ---------- Focus clavier sur l'aperçu ----------
     Quand l'aperçu ne contient encore aucun lien, Tab donne le focus au
     document de l'iframe, et le navigateur n'affiche alors aucun contour.
     On le dessine nous-mêmes, seulement après une tabulation. */
  let derniereTab = 0;
  document.addEventListener("keydown", (e) => {
    if (e.key === "Tab") derniereTab = Date.now();
  });
  const marquerApercu = () =>
    apercu.classList.toggle("a-le-focus", document.activeElement === apercu && Date.now() - derniereTab < 1000);
  window.addEventListener("blur", () => setTimeout(marquerApercu, 0));
  window.addEventListener("focus", () => apercu.classList.remove("a-le-focus"));
  document.addEventListener("focusin", () => apercu.classList.remove("a-le-focus"));

  /* ---------- Branchements ---------- */

  editeur.addEventListener("input", surSaisie);
  $("btn-check").addEventListener("click", surVerification);
  $("btn-download").addEventListener("click", telecharger);
  // Dernier enregistrement quand l'onglet se ferme ou passe en arrière-plan.
  window.addEventListener("pagehide", () => {
    etat.code = editeur.value;
    sauver();
  });

  const retrouve = charger();
  editeur.value = etat.code;
  ajusterHauteur();
  recalculer();
  rafraichirApercu();
  apercuEtat.textContent = decrire(nettoyer(etat.code));
  afficherConsigne();
  afficherEtapes();
  if (!stockageDispo) afficherSauvegarde("indispo");
  else if (retrouve) {
    afficherSauvegarde("restaure", reussites.filter(Boolean).length);
    sauver();
  } else afficherSauvegarde("ok");

  // Pour les tests : window.__atelier.verifier(code, etape) avec etape de 0 à 3.
  window.__atelier = {
    verifier: (code, k) => verifier(code, k).res,
    etats: etatsReels,
    nettoyer: (code) => nettoyer(code).html,
    page: genererPage,
  };
})();
