/* MaxChess language support: English and Spanish. Add translations here as pages are localized. */
(() => {
  const es = {
    "Home & Play":"Inicio y jugar","Universe":"Universo","Community Hub":"Centro de comunidad","World Hub":"Centro mundial",
    "PLAY · FRIENDS · SCHOOLS":"JUGAR · AMIGOS · ESCUELAS","Play Together":"Jugar juntos",
    "Invite friends to games, request rematches and manage school chess groups. MaxChess remains free.":"Invita a tus amigos a jugar, solicita revancha y administra grupos escolares de ajedrez. MaxChess sigue siendo gratis.",
    "Sign in with your normal MaxChess account. Friend invitations and rematches use MaxChess's existing secure database functions. School rosters show each student's MaxChess game count; they do not expose private contact details.":"Inicia sesión con tu cuenta habitual de MaxChess. Las invitaciones y revanchas usan las funciones seguras de MaxChess. Las listas escolares muestran las partidas jugadas, no datos de contacto privados.",
    "👥 Find players & add friends":"👥 Buscar jugadores y agregar amigos","Search by MaxChess username. Only send requests to people you know.":"Busca por nombre de usuario de MaxChess. Envía solicitudes solo a personas que conoces.",
    "Player username":"Nombre de usuario","Search":"Buscar","Search for a player to begin.":"Busca un jugador para comenzar.",
    "✉️ Friend requests":"✉️ Solicitudes de amistad","Review requests sent to you and see requests you have sent.":"Revisa las solicitudes que recibiste y las que has enviado.",
    "Loading friend requests…":"Cargando solicitudes de amistad…","Your friends":"Tus amigos","Loading friends…":"Cargando amigos…",
    "♟ Challenge a friend":"♟ Desafiar a un amigo","Only accepted friends can receive a game invitation.":"Solo los amigos que aceptaste pueden recibir una invitación de partida.",
    "Friend":"Amigo","Time control":"Control de tiempo","Send game invitation":"Enviar invitación de partida","Game invitations":"Invitaciones de partida","Loading invitations…":"Cargando invitaciones…",
    "🔁 Rematches":"🔁 Revanchas","Send a rematch request from one of your completed games, or answer an invitation.":"Envía una solicitud de revancha de una partida terminada o responde a una invitación.",
    "Loading completed games…":"Cargando partidas terminadas…","Incoming rematch requests":"Solicitudes de revancha recibidas","Loading rematches…":"Cargando revanchas…",
    "🏫 School chess groups":"🏫 Grupos escolares de ajedrez","Teachers can create a class and share its join code. Students can join with that code. Teachers can view the roster and the MaxChess games-played totals that students' accounts share with the class.":"Los docentes pueden crear una clase y compartir su código. Los estudiantes pueden unirse con ese código. Los docentes pueden ver la lista y el total de partidas que los estudiantes comparten con la clase.",
    "For inter-class fixtures and league standings, visit":"Para encuentros entre clases y posiciones de la liga, visita",
    "Create a class":"Crear una clase","Class or school group name":"Nombre de la clase o grupo escolar","Create class":"Crear clase",
    "Join a class":"Unirse a una clase","Teacher's join code":"Código de acceso del docente","Join class":"Unirse a la clase",
    "Your classes":"Tus clases","Loading your classes…":"Cargando tus clases…",
    "MaxChess · Free chess for everyone · Keep public usernames and chats appropriate · Never share passwords, home addresses or private contact details.":"MaxChess · Ajedrez gratis para todos · Usa nombres y chats apropiados · Nunca compartas contraseñas, domicilios ni datos privados.",
    "← Workbench":"← Área de trabajo","Play MaxChess":"Jugar MaxChess","MAXCHESS · OFFICIAL GAME TOOLS":"MAXCHESS · HERRAMIENTAS OFICIALES",
    "Tournament Chess Clock":"Reloj de ajedrez para torneos","A two-sided digital game timer with a physical tournament-clock look, clear active-player display, and move buttons.":"Un reloj digital de dos lados con aspecto de reloj de torneo, indicador del jugador activo y botones de movimiento.",
    "TOURNAMENT TIMER":"RELOJ DE TORNEO","2 PLAYER":"2 JUGADORES","Minutes":"Minutos","Increment seconds":"Segundos de incremento",
    "White":"Blancas","Black":"Negras","Player 1":"Jugador 1","Player 2":"Jugador 2","Ready":"Listo",
    "WHITE · PRESS AFTER MOVE":"BLANCAS · PULSA TRAS MOVER","BLACK · PRESS AFTER MOVE":"NEGRAS · PULSA TRAS MOVER",
    "Start":"Iniciar","Pause":"Pausar","Reset":"Reiniciar",
    "Choose a time control and press Start. White moves first.":"Elige un control de tiempo y pulsa Iniciar. Las blancas mueven primero.",
    "Press the matching player's move button after they move. Their clock stops, their increment is added, and the opponent's clock starts. When opened beside a supported MaxChess game, legal moves can switch the clock automatically.":"Pulsa el botón del jugador correspondiente después de mover. Su reloj se detiene, se añade el incremento y comienza el reloj del oponente. En una partida compatible de MaxChess, los movimientos legales pueden cambiar el reloj automáticamente.",
    "MaxChess Player Count":"Cantidad de jugadores de MaxChess","Players online":"Jugadores conectados","Refresh":"Actualizar",
    "Player count updated.":"Cantidad de jugadores actualizada.","Player count is temporarily unavailable. Please try again.":"La cantidad de jugadores no está disponible temporalmente. Inténtalo de nuevo."
  };
  const originalText = new WeakMap(), originalAttrs = new WeakMap();
  const bar = document.createElement("div");
  bar.id = "maxchess-language-bar";
  bar.innerHTML = '<label for="maxchess-language-select">Language / Idioma</label><select id="maxchess-language-select"><option value="en">English</option><option value="es">Español</option></select>';
  const style = document.createElement("style");
  style.textContent = "#maxchess-language-bar{display:flex;justify-content:flex-end;align-items:center;gap:8px;padding:8px 0;font:600 13px system-ui;color:inherit}#maxchess-language-bar select{font:inherit;padding:7px 10px;border-radius:8px;background:#172536;color:inherit;border:1px solid #8c713b}";
  document.head.appendChild(style);
  const root = document.querySelector("main") || document.body;
  root.insertBefore(bar, root.firstChild);
  const select = bar.querySelector("select");
  let lang = "en";
  try { lang = localStorage.getItem("maxchess_language") || "en"; } catch (_) {}
  function translate() {
    document.documentElement.lang = lang;
    document.title = lang === "es" ? (es[document.title] || document.title) : document.title;
    const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
    let node;
    while ((node = walker.nextNode())) {
      if (bar.contains(node.parentElement)) continue;
      if (!originalText.has(node)) originalText.set(node, node.nodeValue);
      const source = originalText.get(node);
      const trimmed = source.trim();
      if (!trimmed) continue;
      const translated = lang === "es" ? (es[trimmed] || source) : source;
      if (node.nodeValue !== translated) node.nodeValue = translated;
    }
    root.querySelectorAll("input,textarea,button,[aria-label],label").forEach(el => {
      ["placeholder","aria-label","title"].forEach(attr => {
        if (!el.hasAttribute(attr)) return;
        let saved = originalAttrs.get(el); if (!saved) { saved = {}; originalAttrs.set(el,saved); }
        if (!(attr in saved)) saved[attr] = el.getAttribute(attr);
        const value = saved[attr]; el.setAttribute(attr, lang === "es" ? (es[value] || value) : value);
      });
    });
  }
  select.value = lang;
  select.addEventListener("change", () => {
    lang = select.value;
    try { localStorage.setItem("maxchess_language", lang); } catch (_) {}
    translate();
  });
  translate();
  new MutationObserver(() => translate()).observe(root,{childList:true,subtree:true,characterData:true});
})();
