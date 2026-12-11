/* ------------------------------------------------------------
   Coder ses premières CGU en HTML
   Mission 1 : le titre principal
   Pas de framework : un aperçu en direct, une vérification
   et des indices progressifs.
   ------------------------------------------------------------ */
(function () {
  "use strict";

  var TEXTE_DEPART = "Conditions générales d’utilisation";

  var editeur = document.getElementById("editeur");
  var apercu = document.getElementById("apercu");
  var apercuEtat = document.getElementById("apercu-etat");
  var btnVerifier = document.getElementById("btn-check");
  var btnIndice = document.getElementById("btn-hint");
  var btnReset = document.getElementById("btn-reset");
  var retour = document.getElementById("retour");
  var indice = document.getElementById("indice");
  var indiceNum = document.getElementById("indice-num");
  var indiceTexte = document.getElementById("indice-texte");

  /* ---------- Aperçu en direct ---------- */

  // Feuille de style de la page du club, affichée dans l'aperçu.
  var STYLE_APERCU = [
    "html{font-family:Georgia,'Times New Roman',serif;color:#222;background:#fff}",
    "body{margin:0;padding:1.1rem 1.4rem 1rem;line-height:1.5;font-size:17px}",
    ".club{display:flex;align-items:center;gap:.5rem;margin:0 0 1.2rem;padding-bottom:.6rem;border-bottom:1px solid #e3e3e3;",
    "font:600 13px/1.2 system-ui,sans-serif;color:#555}",
    ".club span{display:inline-grid;place-items:center;width:22px;height:22px;border-radius:5px;background:#2b4a8b;color:#fff;font-size:13px}",
    "h1{font-size:2em;line-height:1.15;margin:.2em 0 .5em}",
    ".suite{margin-top:1.4rem}",
    ".suite i{display:block;height:9px;margin:9px 0;border-radius:5px;background:#eeeeee}",
    ".mention{margin:1.6rem 0 0;font:italic 12px/1.2 system-ui,sans-serif;color:#9a9a9a}"
  ].join("");

  function construireApercu(code) {
    return (
      "<!DOCTYPE html><html lang=\"fr\"><head><meta charset=\"utf-8\">" +
      "<style>" + STYLE_APERCU + "</style></head><body>" +
      "<p class=\"club\"><span aria-hidden=\"true\">⚃</span>Club des Dés du Jeudi</p>" +
      "<div class=\"contenu\">" + code + "</div>" +
      "<div class=\"suite\" aria-hidden=\"true\"><i style=\"width:92%\"></i><i style=\"width:84%\"></i><i style=\"width:60%\"></i></div>" +
      "<p class=\"mention\">Exemple pédagogique de CGU</p>" +
      "</body></html>"
    );
  }

  function mettreAJourApercu() {
    var code = editeur.value;
    // L'iframe est en sandbox sans scripts : le code saisi ne peut rien exécuter.
    apercu.srcdoc = construireApercu(code);

    // Ce que le navigateur comprend, dit en mots simples.
    var doc = new DOMParser().parseFromString(code, "text/html");
    var titres = doc.body.querySelectorAll("h1");
    var autres = doc.body.querySelectorAll("*");
    var texte = doc.body.textContent.trim();

    if (!texte && !autres.length) {
      apercuEtat.textContent = "La page est vide pour l’instant.";
      apercuEtat.classList.remove("is-heading");
    } else if (titres.length === 1) {
      apercuEtat.textContent = "Le navigateur voit un titre principal : il l’affiche en grand et en gras.";
      apercuEtat.classList.add("is-heading");
    } else if (titres.length > 1) {
      apercuEtat.textContent = "Le navigateur voit " + titres.length + " titres principaux.";
      apercuEtat.classList.add("is-heading");
    } else if (autres.length) {
      apercuEtat.textContent = "Le navigateur voit une balise, mais ce n’est pas encore un titre principal.";
      apercuEtat.classList.remove("is-heading");
    } else {
      apercuEtat.textContent = "Le navigateur voit du texte simple, sans balise.";
      apercuEtat.classList.remove("is-heading");
    }
  }

  /* ---------- Vérification ---------- */

  function normaliser(txt) {
    return txt
      .replace(/[’‘`´]/g, "'")
      .replace(/\s+/g, " ")
      .trim()
      .toLowerCase();
  }

  function extrait(txt, max) {
    var t = txt.replace(/\s+/g, " ").trim();
    return t.length > max ? t.slice(0, max - 1) + "…" : t;
  }

  function echec(titre, corps, extra) {
    return { ok: false, titre: titre, corps: corps, extra: extra || "" };
  }

  // Analyse le code et renvoie un retour précis.
  // Dans les messages, `…` est affiché comme du code.
  function analyser(source) {
    var code = source.trim();

    if (!code) {
      return echec(
        "La zone de code est vide.",
        "Écrivez le texte `" + TEXTE_DEPART + "`, puis entourez-le de balises. Le bouton « Recommencer » remet le texte de départ."
      );
    }

    if (code.indexOf("<") === -1 && code.indexOf(">") === -1) {
      return echec(
        "Pas encore de balise.",
        "Pour l’instant, c’est du texte simple. Ajoutez `<h1>` tout au début, avant le premier mot."
      );
    }

    if (/<\s*\\/.test(code) || /\\\s*h1/i.test(code)) {
      return echec(
        "Mauvaise barre dans la fermeture.",
        "La balise de fermeture utilise la barre oblique `/` (Maj + : sur un clavier AZERTY), pas la barre inverse `\\`. Écrivez `</h1>`."
      );
    }

    // 1. Chevrons : chaque « < » doit avoir son « > », et inversement.
    var ouvert = -1;
    for (var i = 0; i < code.length; i++) {
      var c = code.charAt(i);
      if (c === "<") {
        if (ouvert !== -1) {
          return echec(
            "Une balise n’est pas refermée par >.",
            "Le morceau `" + extrait(code.slice(ouvert, i), 24) + "` commence par < mais ne se termine pas par >. Une balise s’écrit toujours entre < et >, comme `<h1>`."
          );
        }
        ouvert = i;
      } else if (c === ">") {
        if (ouvert === -1) {
          var avant = code.slice(Math.max(0, i - 4), i + 1);
          return echec(
            "Il manque un chevron <.",
            "Le morceau `" + avant.trim() + "` se termine par > mais ne commence pas par <. Ajoutez < devant pour obtenir une balise complète."
          );
        }
        ouvert = -1;
      }
    }
    if (ouvert !== -1) {
      return echec(
        "Une balise n’est pas terminée.",
        "Le morceau `" + extrait(code.slice(ouvert), 24) + "` commence par < mais il manque > à la fin."
      );
    }

    // 2. Lecture des balises.
    var balises = [];
    var re = /<([^<>]*)>/g;
    var m;
    while ((m = re.exec(code)) !== null) {
      balises.push({ brut: m[0], dedans: m[1], debut: m.index, fin: m.index + m[0].length });
    }

    var majuscules = false;
    for (var b = 0; b < balises.length; b++) {
      var bal = balises[b];
      var dedans = bal.dedans;
      var fermante = /^\s*\//.test(dedans);
      var nom = dedans.replace(/^\s*\/?\s*/, "").replace(/\s+$/, "");

      if (!nom) {
        return echec(
          "Une balise est vide.",
          "La balise `" + bal.brut + "` ne contient pas de nom. Écrivez h1 entre les chevrons : `" + (fermante ? "</h1>" : "<h1>") + "`."
        );
      }
      if (/^h\s+1$/i.test(nom)) {
        return echec(
          "Un espace s’est glissé dans la balise.",
          "Dans `" + bal.brut + "`, écrivez h1 d’un seul bloc, sans espace : `" + (fermante ? "</h1>" : "<h1>") + "`."
        );
      }
      if (/^h[2-6]$/i.test(nom)) {
        return echec(
          "Ce n’est pas le bon niveau de titre.",
          "`<" + nom.toLowerCase() + ">` sert pour un sous-titre. Le titre principal de la page s’écrit avec `<h1>` (le chiffre 1)."
        );
      }
      if (/^(titre|title|t1|h|head|header)$/i.test(nom)) {
        return echec(
          "Le nom de la balise n’est pas le bon.",
          "Vous avez écrit `" + bal.brut + "`. Les balises HTML sont des abréviations en anglais : le titre principal s’écrit h1, pour « heading 1 »."
        );
      }
      if (!/^h1$/i.test(nom)) {
        return echec(
          "Cette balise n’est pas celle attendue.",
          "Vous avez écrit `" + bal.brut + "`. Pour cette mission, utilisez uniquement `<h1>` et `</h1>`."
        );
      }
      if (dedans !== (fermante ? "/" : "") + nom) {
        return echec(
          "Un espace s’est glissé dans la balise.",
          "Dans `" + bal.brut + "`, retirez les espaces : écrivez `" + (fermante ? "</h1>" : "<h1>") + "`, tout attaché."
        );
      }
      if (nom !== "h1") majuscules = true;
      bal.fermante = fermante;
    }

    // 3. Ouverture, fermeture, ordre.
    var ouvrantes = balises.filter(function (x) { return !x.fermante; });
    var fermantes = balises.filter(function (x) { return x.fermante; });

    if (ouvrantes.length === 0) {
      return echec(
        "Il manque la balise d’ouverture.",
        "La fermeture `</h1>` est là, mais pas l’ouverture. Ajoutez `<h1>` au tout début du texte."
      );
    }
    if (fermantes.length === 0 && ouvrantes.length === 2) {
      return echec(
        "Les deux balises sont identiques.",
        "Vous avez écrit deux fois `<h1>`. La seconde doit refermer le titre : ajoutez une barre oblique pour obtenir `</h1>`."
      );
    }
    if (fermantes.length === 0) {
      return echec(
        "Le titre est ouvert mais jamais fermé.",
        "Ajoutez `</h1>` à la fin du texte.",
        "L’aperçu peut sembler correct, car le navigateur devine la suite. Mais sans fermeture, tout ce que vous écrirez ensuite fera aussi partie du titre."
      );
    }
    if (ouvrantes.length > 1 || fermantes.length > 1) {
      return echec(
        "Il y a plusieurs titres principaux.",
        "Une page n’a qu’un seul titre principal : gardez une seule paire `<h1>` … `</h1>`."
      );
    }

    var ouv = ouvrantes[0];
    var ferm = fermantes[0];
    if (ferm.debut < ouv.debut) {
      return echec(
        "Les balises sont inversées.",
        "La fermeture `</h1>` arrive avant l’ouverture `<h1>`. Placez `<h1>` au début et `</h1>` à la fin."
      );
    }

    // 4. Contenu et texte resté dehors.
    var contenu = code.slice(ouv.fin, ferm.debut);
    var dehorsAvant = code.slice(0, ouv.debut).trim();
    var dehorsApres = code.slice(ferm.fin).trim();

    if (!contenu.trim()) {
      return echec(
        "Le titre est vide.",
        "Les balises sont bien écrites, mais il n’y a rien entre elles. Placez votre texte entre `<h1>` et `</h1>`."
      );
    }
    if (dehorsAvant) {
      return echec(
        "Une partie du texte est restée avant le titre.",
        "`" + extrait(dehorsAvant, 40) + "` se trouve avant `<h1>`. Déplacez `<h1>` tout au début pour que le titre entier soit entouré."
      );
    }
    if (dehorsApres) {
      return echec(
        "Une partie du texte est restée après le titre.",
        "`" + extrait(dehorsApres, 40) + "` se trouve après `</h1>`. Déplacez `</h1>` tout à la fin."
      );
    }

    // 5. Réussi.
    var titre = contenu.replace(/\s+/g, " ").trim();
    var conseil = majuscules
      ? "Le navigateur accepte les majuscules, mais l’habitude est d’écrire les balises en minuscules : `<h1>`."
      : "";

    if (normaliser(titre) === normaliser(TEXTE_DEPART)) {
      return {
        ok: true,
        titre: "Bravo, c’est le titre principal de vos CGU.",
        corps: "`<h1>` ouvre le titre et `</h1>` le referme. Le navigateur affiche maintenant « " + titre + " » en grand et en gras, en haut de la page du club.",
        extra: conseil
      };
    }
    return {
      ok: true,
      titre: "Bravo, votre titre principal est bien codé.",
      corps: "« " + extrait(titre, 60) + " » est entouré par `<h1>` et `</h1>`. Pour des CGU, le titre habituel reste « " + TEXTE_DEPART + " ».",
      extra: conseil
    };
  }

  // Écrit un texte en transformant les passages `entre accents graves` en <code>.
  function remplir(el, txt) {
    el.textContent = "";
    var morceaux = txt.split("`");
    for (var i = 0; i < morceaux.length; i++) {
      if (!morceaux[i]) continue;
      if (i % 2 === 1) {
        var c = document.createElement("code");
        c.textContent = morceaux[i];
        el.appendChild(c);
      } else {
        el.appendChild(document.createTextNode(morceaux[i]));
      }
    }
  }

  function afficherRetour(res) {
    retour.hidden = false;
    retour.className = "feedback " + (res.ok ? "is-ok" : "is-error");
    retour.textContent = "";

    var t = document.createElement("p");
    t.className = "feedback-title";
    t.textContent = res.titre;
    var corps = document.createElement("p");
    corps.className = "feedback-body";
    remplir(corps, res.corps);
    retour.appendChild(t);
    retour.appendChild(corps);

    if (res.extra) {
      var x = document.createElement("p");
      x.className = "feedback-extra";
      remplir(x, res.extra);
      retour.appendChild(x);
    }

    // Petite animation pour montrer qu'un nouveau retour est arrivé.
    void retour.offsetWidth;
    retour.classList.add("is-fresh");
  }

  /* ---------- Indices progressifs ---------- */

  var INDICES = [
    "Le titre principal se code avec la balise `h1`. Regardez la figure 1 : combien de balises entourent « Mon carnet de jeux », et où sont-elles placées ?",
    "Placez `<h1>` juste avant le mot « Conditions ». La deuxième balise va tout à la fin, après « utilisation » : c’est la même, avec une barre oblique en plus.",
    "Votre code doit avoir cette forme : `<h1>` puis votre texte puis `</h1>`, sans espace dans les balises. Il ne vous reste qu’à les taper autour du texte."
  ];
  var niveauIndice = 0;

  function montrerIndice() {
    if (niveauIndice < INDICES.length) niveauIndice++;
    indice.hidden = false;
    indiceNum.textContent = "Indice " + niveauIndice + " sur " + INDICES.length;
    remplir(indiceTexte, INDICES[niveauIndice - 1]);
    if (niveauIndice >= INDICES.length) {
      btnIndice.textContent = "Revoir le dernier indice";
    } else {
      btnIndice.textContent = "Voir un autre indice";
    }
  }

  /* ---------- Branchements ---------- */

  editeur.addEventListener("input", function () {
    mettreAJourApercu();
    // Un ancien retour ne correspond plus au code : on le retire.
    if (!retour.hidden) {
      retour.hidden = true;
    }
  });

  btnVerifier.addEventListener("click", function () {
    afficherRetour(analyser(editeur.value));
  });

  btnIndice.addEventListener("click", montrerIndice);

  btnReset.addEventListener("click", function () {
    editeur.value = TEXTE_DEPART;
    retour.hidden = true;
    mettreAJourApercu();
    editeur.focus();
  });

  mettreAJourApercu();

  // Exposé pour les tests manuels dans la console.
  window.__analyserCGU = analyser;
})();
