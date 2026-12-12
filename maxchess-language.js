/* MaxChess native i18n runtime.
   Inspired by Lichess's translation-key workflow; this is an independent
   JavaScript implementation for static GitHub Pages (no Google Translate). */
(() => {
  "use strict";
  if (window.MaxChessI18n) return;

  const LANGUAGES = [
    { code: "en", name: "English" },
    { code: "es-MX", name: "Español (México)" },
    { code: "fr", name: "Français" }
  ];

  // Exact phrase translations only: chess notation, moves, usernames, numbers,
  // game positions and unknown/dynamic text are left untouched.
  const MESSAGES = {
    "es-MX": {
      "MaxChess language":"Idioma de MaxChess","HOME":"INICIO","Home":"Inicio",
      "PLAY":"JUGAR","Play":"Jugar","LEARN":"APRENDER","Learn":"Aprender",
      "WATCH":"VER","Watch":"Ver","COMMUNITY":"COMUNIDAD","Community":"Comunidad",
      "MORE":"MÁS","More":"Más","Sign in":"Iniciar sesión","Log in":"Iniciar sesión",
      "Sign up":"Registrarse","Create account":"Crear cuenta","Register":"Registrarse",
      "Play now":"Jugar ahora","Play computer":"Jugar contra la computadora",
      "Play a friend":"Jugar con un amigo","Puzzles":"Problemas","Puzzle":"Problema",
      "Lessons":"Lecciones","Openings":"Aperturas","Analysis":"Análisis",
      "Training":"Entrenamiento","Tournaments":"Torneos","Tournament":"Torneo",
      "Leaderboard":"Clasificación","Players":"Jugadores","Profile":"Perfil",
      "Settings":"Configuración","Support MaxChess":"Apoyar a MaxChess",
      "News":"Noticias","About":"Acerca de","Help":"Ayuda","Back":"Volver",
      "Back to MaxChess":"Volver a MaxChess","Refresh":"Actualizar",
      "Refresh count":"Actualizar contador","Loading…":"Cargando…",
      "Loading player count…":"Cargando el número de jugadores…",
      "Updating…":"Actualizando…","Player count updated.":"Contador de jugadores actualizado.",
      "Player count is temporarily unavailable. Please try again.":"El contador de jugadores no está disponible temporalmente. Inténtalo de nuevo.",
      "Players registered on MaxChess":"Jugadores registrados en MaxChess",
      "This counts registered accounts, not people currently online. Updates automatically every 60 seconds.":"Esto cuenta las cuentas registradas, no las personas conectadas. Se actualiza automáticamente cada 60 segundos.",
      "Privacy Policy":"Política de privacidad","Terms of Service":"Términos del servicio",
      "That page moved off the board.":"Esa página salió del tablero.",
      "The link may be old or typed incorrectly. MaxChess is still here — head back to the home page and choose a section from the menu.":"Es posible que el enlace sea antiguo o esté mal escrito. MaxChess sigue aquí: vuelve al inicio y elige una sección del menú.",
      "Find the queen!":"¡Encuentra a la reina!","Play again":"Jugar de nuevo",
      "Tap a square to find the hidden queen.":"Toca una casilla para encontrar a la reina escondida.",
      "Not that square — try another!":"¡No es esa casilla! Prueba otra.",
      "Back to MaxChess":"Volver a MaxChess","Daily puzzle":"Problema diario",
      "Daily Puzzle":"Problema diario","Play a game":"Jugar una partida",
      "Start playing":"Comenzar a jugar","Computer":"Computadora","Friend":"Amigo",
      "Create":"Crear","Cancel":"Cancelar","Save":"Guardar","Close":"Cerrar",
      "Search":"Buscar","Submit":"Enviar","Continue":"Continuar","Next":"Siguiente",
      "Previous":"Anterior","Online":"En línea","Offline":"Desconectado",
      "Choose a language":"Elige un idioma","Language":"Idioma"
    },
    "fr": {
      "MaxChess language":"Langue de MaxChess","HOME":"ACCUEIL","Home":"Accueil",
      "PLAY":"JOUER","Play":"Jouer","LEARN":"APPRENDRE","Learn":"Apprendre",
      "WATCH":"REGARDER","Watch":"Regarder","COMMUNITY":"COMMUNAUTÉ","Community":"Communauté",
      "MORE":"PLUS","More":"Plus","Sign in":"Se connecter","Log in":"Se connecter",
      "Sign up":"S’inscrire","Create account":"Créer un compte","Register":"S’inscrire",
      "Play now":"Jouer maintenant","Play computer":"Jouer contre l’ordinateur",
      "Play a friend":"Jouer avec un ami","Puzzles":"Problèmes","Puzzle":"Problème",
      "Lessons":"Leçons","Openings":"Ouvertures","Analysis":"Analyse",
      "Training":"Entraînement","Tournaments":"Tournois","Tournament":"Tournoi",
      "Leaderboard":"Classement","Players":"Joueurs","Profile":"Profil",
      "Settings":"Paramètres","Support MaxChess":"Soutenir MaxChess",
      "News":"Actualités","About":"À propos","Help":"Aide","Back":"Retour",
      "Back to MaxChess":"Retour à MaxChess","Refresh":"Actualiser",
      "Refresh count":"Actualiser le compteur","Loading…":"Chargement…",
      "Loading player count…":"Chargement du nombre de joueurs…",
      "Updating…":"Mise à jour…","Player count updated.":"Nombre de joueurs mis à jour.",
      "Player count is temporarily unavailable. Please try again.":"Le nombre de joueurs est temporairement indisponible. Réessayez.",
      "Players registered on MaxChess":"Joueurs inscrits sur MaxChess",
      "This counts registered accounts, not people currently online. Updates automatically every 60 seconds.":"Ce nombre correspond aux comptes inscrits, et non aux personnes actuellement en ligne. Mise à jour automatique toutes les 60 secondes.",
      "Privacy Policy":"Politique de confidentialité","Terms of Service":"Conditions d’utilisation",
      "That page moved off the board.":"Cette page a quitté l’échiquier.",
      "The link may be old or typed incorrectly. MaxChess is still here — head back to the home page and choose a section from the menu.":"Le lien est peut-être ancien ou mal saisi. MaxChess est toujours là : retournez à l’accueil et choisissez une rubrique dans le menu.",
      "Find the queen!":"Trouvez la dame !","Play again":"Rejouer",
      "Tap a square to find the hidden queen.":"Touchez une case pour trouver la dame cachée.",
      "Not that square — try another!":"Ce n’est pas cette case. Essayez encore.",
      "Daily puzzle":"Problème du jour","Daily Puzzle":"Problème du jour",
      "Play a game":"Jouer une partie","Start playing":"Commencer à jouer",
      "Computer":"Ordinateur","Friend":"Ami","Create":"Créer","Cancel":"Annuler",
      "Save":"Enregistrer","Close":"Fermer","Search":"Rechercher","Submit":"Envoyer",
      "Continue":"Continuer","Next":"Suivant","Previous":"Précédent",
      "Online":"En ligne","Offline":"Hors ligne","Choose a language":"Choisir une langue",
      "Language":"Langue"
    }
  };

  const originalText = new WeakMap();
  const originalAttrs = new WeakMap();
  let currentLanguage = "en";
  let observer = null;
  let busy = false;

  function getOriginal(node) {
    if (!originalText.has(node)) originalText.set(node, node.nodeValue);
    return originalText.get(node);
  }

  function translateTextNode(node) {
    if (!node || !node.parentElement) return;
    const parent = node.parentElement;
    if (parent.closest("#maxchess-global-language,script,style,noscript,code,pre,textarea,input,select,option,[contenteditable='true'],[data-no-translate]")) return;
    const source = getOriginal(node);
    const trimmed = source.trim();
    if (!trimmed || trimmed.length > 180) return;
    const dictionary = MESSAGES[currentLanguage] || {};
    const translated = currentLanguage === "en" ? source : source.replace(trimmed, dictionary[trimmed] || trimmed);
    if (node.nodeValue !== translated) node.nodeValue = translated;
  }

  function translateAttributes(root) {
    const elements = [];
    if (root.nodeType === 1) elements.push(root);
    if (root.querySelectorAll) elements.push(...root.querySelectorAll("[aria-label],[title],[placeholder]"));
    const dictionary = MESSAGES[currentLanguage] || {};
    for (const el of elements) {
      if (el.closest && el.closest("#maxchess-global-language")) continue;
      for (const attr of ["aria-label", "title", "placeholder"]) {
        if (!el.hasAttribute || !el.hasAttribute(attr)) continue;
        let originals = originalAttrs.get(el);
        if (!originals) { originals = {}; originalAttrs.set(el, originals); }
        if (!(attr in originals)) originals[attr] = el.getAttribute(attr);
        const original = originals[attr];
        const key = original.trim();
        if (key && key.length <= 180) el.setAttribute(attr, currentLanguage === "en" ? original : dictionary[key] || original);
      }
    }
  }

  function translateTree(root) {
    if (!root) return;
    const doc = root.ownerDocument || document;
    const walker = doc.createTreeWalker(root, NodeFilter.SHOW_TEXT);
    let node;
    while ((node = walker.nextNode())) translateTextNode(node);
    translateAttributes(root);
  }

  function applyLanguage(code) {
    currentLanguage = LANGUAGES.some(language => language.code === code) ? code : "en";
    document.documentElement.lang = currentLanguage;
    translateTree(document.body);
    const selector = document.getElementById("mc-language-select");
    if (selector && selector.value !== currentLanguage) selector.value = currentLanguage;
    const pickerLabel = document.querySelector("#maxchess-global-language .mc-language-label");
    if (pickerLabel) pickerLabel.textContent = "🌐 " + (currentLanguage === "en" ? "MaxChess language" : (MESSAGES[currentLanguage] || {})["MaxChess language"] || "MaxChess language");
    if (selector) selector.setAttribute("aria-label", currentLanguage === "es-MX" ? "Elige un idioma" : currentLanguage === "fr" ? "Choisir une langue" : "Choose a language");
    try { localStorage.setItem("maxchess_site_language", currentLanguage); } catch (_) {}
    window.dispatchEvent(new CustomEvent("maxchess:languagechange", { detail: { language: currentLanguage } }));
  }

  function addPicker() {
    if (document.getElementById("maxchess-global-language")) return;
    const bar = document.createElement("div");
    bar.id = "maxchess-global-language";
    bar.setAttribute("data-no-translate", "");
    const label = document.createElement("label");
    label.className = "mc-language-label";
    label.htmlFor = "mc-language-select";
    label.textContent = "🌐 MaxChess language";
    const select = document.createElement("select");
    select.id = "mc-language-select";
    select.setAttribute("aria-label", "Choose a language");
    for (const language of LANGUAGES) {
      const option = document.createElement("option");
      option.value = language.code;
      option.textContent = language.name;
      select.appendChild(option);
    }
    select.addEventListener("change", () => applyLanguage(select.value));
    bar.append(label, select);
    const style = document.createElement("style");
    style.textContent = "#maxchess-global-language{box-sizing:border-box;position:relative;z-index:25;display:flex;justify-content:flex-end;align-items:center;gap:9px;flex-wrap:wrap;padding:7px max(12px,env(safe-area-inset-right)) 7px max(12px,env(safe-area-inset-left));background:#091321;color:#f5f7fb;border-bottom:1px solid #53647a;font:600 13px/1.35 system-ui,-apple-system,sans-serif}#maxchess-global-language .mc-language-label{letter-spacing:.02em}#maxchess-global-language select{max-width:min(65vw,260px);min-width:145px;padding:7px 10px;border:1px solid #b58a35;border-radius:8px;background:#172536;color:#fff;font:inherit}#maxchess-global-language select:focus-visible{outline:3px solid #75bfff;outline-offset:2px}#pageLanguage,label[for=pageLanguage]{display:none!important}";
    document.head.appendChild(style);
    document.body.insertBefore(bar, document.body.firstChild);
  }

  function startObserver() {
    if (observer || !document.body) return;
    observer = new MutationObserver(records => {
      if (busy) return;
      busy = true;
      for (const record of records) {
        if (record.type === "characterData") translateTextNode(record.target);
        for (const added of record.addedNodes || []) {
          if (added.nodeType === 3) translateTextNode(added);
          else if (added.nodeType === 1 && !added.closest("#maxchess-global-language")) translateTree(added);
        }
      }
      busy = false;
    });
    observer.observe(document.body, { childList: true, characterData: true, subtree: true });
  }

  window.MaxChessI18n = {
    languages: LANGUAGES.map(({code,name}) => ({code,name})),
    getLanguage: () => currentLanguage,
    setLanguage: applyLanguage,
    // Pages can opt into stable translation keys with data-mc-i18n.
    translate: (key, fallback) => (MESSAGES[currentLanguage] || {})[key] || fallback || key
  };

  function init() {
    addPicker();
    let saved = "en";
    try { saved = localStorage.getItem("maxchess_site_language") || "en"; } catch (_) {}
    applyLanguage(saved);
    startObserver();
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init, { once: true });
  else init();
})();