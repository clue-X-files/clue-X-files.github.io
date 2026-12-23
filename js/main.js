(function () {
  var MENU_PUNKTE = [
    { label: "main", info: "Startseite & Übersicht" },
    { label: "books", info: "CLUE_X Bücher" },
    { label: "akten", info: "Fälle & Ermittlungsakten" },
    { label: "zusatz", info: "Extras & Rätsel-Tools" },
    { label: "support", info: "Hilfe & Kontakt" },
    { label: "abt", info: "Über CLUE_X" },
    { label: "datenschutz", info: "Datenschutz-Info" }
  ];

  var INHALTE = {
    main: {
      status: "● SYSTEM ONLINE // MAIN",
      html: "Nutze das Menü oben links (<strong>☰</strong>), um Bücher, Akten und Extras direkt aufzurufen."
    },
    books: {
      status: "● BÜCHER // VERZEICHNIS",
      html: "<strong>CLUE_X // FALL 01</strong> – In Arbeit<br><strong>CLUE_X // FALL 02</strong> – Geplant"
    },
    akten: {
      status: "● AKTEN // ERMITTLUNGEN",
      html: "Hier erscheinen die einzelnen Ermittlungsakten und Rätsel – ohne neue QR-Codes drucken zu müssen."
    },
    zusatz: {
      status: "● ZUSATZ // EXTRAS",
      html: "Zusätzliche Hinweise, Mini-Games und Rätsel-Werkzeuge."
    },
    support: {
      status: "● SUPPORT // KONTAKT",
      html: "Fragen oder Probleme mit einer Akte? <strong>clue_X_support@proton.me</strong>"
    },
    abt: {
      status: "● ABT // ÜBER CLUE_X",
      html: "<strong>CLUE_X</strong> verbindet Taschenbuch-Krimis mit interaktiven Web-Rätseln."
    },
    datenschutz: {
      status: "● DATENSCHUTZ // INFO",
      html: "Diese Seite läuft ohne Werbung und ohne Tracking-Cookies von Drittanbietern."
    }
  };

  function ensureStyle() {
    if (window.ClueXStyle && typeof window.ClueXStyle.inject === "function") {
      window.ClueXStyle.inject();
    }
  }

  function renderUI() {
    var app = document.getElementById("app");
    if (!app) return;

    var menuHtml = MENU_PUNKTE.map(function (p, i) {
      return (
        '<button type="button" class="menu-link' + (i === 0 ? " active" : "") + '" data-nav="' + p.label + '">' +
        "<strong>" + p.label + "</strong>" +
        "<span>" + p.info + "</span>" +
        "</button>"
      );
    }).join("");

    app.innerHTML = `
      <div id="start-screen">
        <div class="folder-wrapper" id="open-folder">
          <div class="folder-tab">AKTE #001</div>
          <div class="folder-body">
            <div class="folder-title">CLUE<span>_</span>X</div>
            <div class="stamp">STRENG VERTRAULICH</div>
            <div class="open-now">▶ OPEN NOW</div>
          </div>
        </div>
      </div>

      <div id="intro-screen">
        <div class="intro-meta"><span>AKTE #001</span><span>SCAN-MODUS</span></div>
        <div class="scanner-frame">
          <div class="scan-line"></div>
          <div class="intro-terminal" id="terminal-text">&gt; INITIALISIERE ARCHIV...</div>
          <div class="intro-logo" id="intro-logo">CLUE<span style="color:#fff;">_</span>X</div>
        </div>
        <div class="intro-bar-wrap"><div class="intro-bar" id="intro-bar"></div></div>
        <button class="skip-btn" id="skip-intro">ÜBERSPRINGEN &gt;&gt;</button>
      </div>

      <div id="main-content">
        <div class="top-bar"><button class="menu-btn" id="menu-toggle" type="button">☰</button></div>
        <div id="drawer">${menuHtml}</div>
        <div class="logo">CLUE<span style="color:#fff;">_</span>X</div>
        <div class="subtitle">INTERAKTIVE KRIMI-AKTEN</div>
        <div class="card">
          <div class="status" id="section-status"></div>
          <p class="hint" id="section-text"></p>
        </div>
        <div class="footer-meta">ARCHIV-STATUS: AKTIV // VERSCHLÜSSELTE VERBINDUNG</div>
      </div>
    `;
  }

  function setSection(key) {
    var item = INHALTE[key] || INHALTE.main;
    var statusEl = document.getElementById("section-status");
    var textEl = document.getElementById("section-text");
    if (statusEl) statusEl.textContent = item.status;
    if (textEl) textEl.innerHTML = item.html;

    document.querySelectorAll("#drawer .menu-link").forEach(function (btn) {
      btn.classList.toggle("active", btn.getAttribute("data-nav") === key);
    });
  }

  function initAll() {
    ensureStyle();
    renderUI();
    setSection("main");

    if (window.ClueXIntro && typeof window.ClueXIntro.bind === "function") {
      window.ClueXIntro.bind();
    }

    var toggleBtn = document.getElementById("menu-toggle");
    var drawer = document.getElementById("drawer");
    if (!toggleBtn || !drawer) return;

    toggleBtn.onclick = function (e) {
      e.stopPropagation();
      drawer.classList.toggle("open");
    };

    drawer.querySelectorAll(".menu-link").forEach(function (btn) {
      btn.onclick = function () {
        setSection(btn.getAttribute("data-nav"));
        drawer.classList.remove("open");
      };
    });

    document.addEventListener("click", function (e) {
      if (!drawer.contains(e.target) && e.target !== toggleBtn) {
        drawer.classList.remove("open");
      }
    });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initAll);
  } else {
    initAll();
  }
})();
