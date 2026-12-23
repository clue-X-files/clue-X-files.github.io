(function () {
  var introTimer = null;
  var audioCtx = null;

  var css = `
    * { box-sizing: border-box; margin: 0; padding: 0; }
    body {
      background-color: #0e1014;
      background-image:
        radial-gradient(circle at 50% 18%, rgba(255, 42, 42, 0.14) 0%, transparent 45%),
        radial-gradient(circle at 85% 85%, rgba(46, 204, 113, 0.06) 0%, transparent 40%),
        linear-gradient(rgba(255, 255, 255, 0.03) 1px, transparent 1px),
        linear-gradient(90deg, rgba(255, 255, 255, 0.03) 1px, transparent 1px),
        radial-gradient(circle at 50% 45%, #1d2026 0%, #090a0d 100%);
      background-size: 100% 100%, 100% 100%, 36px 36px, 36px 36px, 100% 100%;
      background-attachment: fixed;
      color: #e5e5e5;
      font-family: 'Courier New', Courier, monospace;
      min-height: 100vh;
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      text-align: center;
      overflow-x: hidden;
    }
    #start-screen, #intro-screen {
      position: fixed;
      inset: 0;
      background: inherit;
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      z-index: 100;
      padding: 20px;
    }
    .folder-wrapper {
      width: 300px;
      max-width: 88vw;
      cursor: pointer;
      transform: rotate(-1.5deg);
      transition: transform 0.25s ease;
      user-select: none;
    }
    .folder-wrapper:hover, .folder-wrapper:active { transform: rotate(0deg) scale(1.03); }
    .folder-tab {
      width: 125px;
      height: 26px;
      background: #44423d;
      border: 1px solid #5c5952;
      border-bottom: none;
      border-radius: 6px 12px 0 0;
      display: flex;
      align-items: center;
      justify-content: center;
      font-size: 0.7rem;
      font-weight: bold;
      letter-spacing: 0.12rem;
      color: #b8b3a8;
    }
    .folder-body {
      position: relative;
      height: 210px;
      background: radial-gradient(circle at 20% 20%, #4d4b46 0%, #2a2926 100%);
      border: 1px solid #5c5952;
      border-radius: 0 8px 8px 8px;
      padding: 20px;
      display: flex;
      flex-direction: column;
      justify-content: space-between;
      align-items: center;
      box-shadow: 0 18px 35px rgba(0,0,0,0.75), inset 0 0 25px rgba(0,0,0,0.55);
      overflow: hidden;
    }
    .folder-body::after {
      content: "";
      position: absolute;
      bottom: 0;
      right: 0;
      width: 24px;
      height: 24px;
      background: linear-gradient(135deg, #252422 50%, #141517 51%);
    }
    .folder-title { margin-top: 12px; font-size: 2.1rem; font-weight: bold; letter-spacing: 0.25rem; color: #d6d2c9; }
    .folder-title span { color: #ff2a2a; }
    .stamp { border: 2px solid #ff2a2a; color: #ff2a2a; font-size: 0.72rem; font-weight: bold; padding: 3px 10px; letter-spacing: 0.15rem; transform: rotate(-6deg); }
    .open-now { width: 85%; padding: 10px; background: rgba(15,16,19,0.8); border: 1px solid #ff2a2a; color: #ff2a2a; font-size: 0.95rem; font-weight: bold; letter-spacing: 0.22rem; border-radius: 4px; }

    #intro-screen { display: none; z-index: 90; background: #07080a; }
    .intro-meta {
      width: min(88vw, 340px);
      display: flex;
      justify-content: space-between;
      font-size: 0.7rem;
      color: #777;
      letter-spacing: 0.1rem;
      margin-bottom: 8px;
    }
    .scanner-frame {
      position: relative;
      width: min(88vw, 340px);
      height: 215px;
      border: 1px solid rgba(255, 255, 255, 0.16);
      border-radius: 6px;
      background-color: #0b0d11;
      background-image:
        linear-gradient(rgba(255, 255, 255, 0.035) 1px, transparent 1px),
        linear-gradient(90deg, rgba(255, 255, 255, 0.035) 1px, transparent 1px);
      background-size: 20px 20px;
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      overflow: hidden;
      box-shadow: inset 0 0 30px rgba(0, 0, 0, 0.8);
    }
    .scanner-frame::before,
    .scanner-frame::after {
      content: "";
      position: absolute;
      width: 14px;
      height: 14px;
      border-color: #ff2a2a;
      pointer-events: none;
    }
    .scanner-frame::before {
      top: 8px;
      left: 8px;
      border-top: 2px solid #ff2a2a;
      border-left: 2px solid #ff2a2a;
    }
    .scanner-frame::after {
      bottom: 8px;
      right: 8px;
      border-bottom: 2px solid #ff2a2a;
      border-right: 2px solid #ff2a2a;
    }
    .scan-line {
      position: absolute;
      left: 6px;
      right: 6px;
      height: 2px;
      background: #ff2a2a;
      box-shadow: 0 0 14px 3px rgba(255, 42, 42, 0.75);
      animation: scanMove 2.2s ease-in-out infinite alternate;
      pointer-events: none;
    }
    @keyframes scanMove {
      0% { top: 14px; }
      100% { top: calc(100% - 16px); }
    }
    .intro-terminal { font-size: 0.82rem; color: #2ecc71; letter-spacing: 0.1rem; margin-bottom: 14px; z-index: 2; }
    .intro-logo { font-size: 3.1rem; font-weight: bold; letter-spacing: 0.38rem; color: #ff2a2a; text-shadow: 0 0 22px rgba(255,42,42,0.8); opacity: 0; transform: scale(0.88); transition: opacity 2.5s ease, transform 4.5s ease; z-index: 2; }
    .intro-logo.active { opacity: 1; transform: scale(1.04); }
    .intro-bar-wrap { width: min(88vw, 340px); height: 4px; background: #1c1f26; margin-top: 16px; overflow: hidden; border-radius: 2px; }
    .intro-bar { width: 0%; height: 100%; background: #ff2a2a; transition: width 6.6s linear; }
    .skip-btn { position: absolute; bottom: 25px; right: 25px; background: none; border: none; color: #666; font-family: inherit; font-size: 0.85rem; cursor: pointer; }

    #main-content { width: 100%; max-width: 480px; padding: 20px; opacity: 0; transition: opacity 0.8s ease; }
    #main-content.visible { opacity: 1; }
    .top-bar { position: fixed; top: 16px; right: 16px; z-index: 50; }
    .menu-btn { background: #111319; border: 1px solid #2a2d36; color: #e5e5e5; font-family: inherit; font-size: 0.85rem; padding: 8px 14px; border-radius: 6px; cursor: pointer; }
    #drawer { display: none; position: fixed; top: 58px; right: 16px; width: 260px; background: #111319; border: 1px solid #2a2d36; border-radius: 8px; padding: 16px; text-align: left; z-index: 60; }
    #drawer.open { display: block; }
    #drawer h4 { color: #ff2a2a; font-size: 0.8rem; margin-bottom: 10px; }
    .book-item { padding: 10px; border: 1px solid #1f222b; border-radius: 6px; margin-bottom: 8px; background: #0b0c10; }
    .book-item strong { display: block; font-size: 0.85rem; color: #fff; }
    .book-item span { font-size: 0.75rem; color: #888; }
    .logo { font-size: 3.2rem; font-weight: bold; letter-spacing: 0.35rem; color: #ff2a2a; text-shadow: 0 0 18px rgba(255,42,42,0.65); }
    .subtitle { margin-top: 8px; font-size: 0.95rem; color: #888; letter-spacing: 0.2rem; }
    .card {
      position: relative;
      margin-top: 32px;
      border: 1px solid rgba(255, 255, 255, 0.12);
      background: rgba(17, 19, 25, 0.88);
      backdrop-filter: blur(6px);
      padding: 26px 24px;
      border-radius: 10px;
      box-shadow: 0 18px 40px rgba(0, 0, 0, 0.65);
    }
    .card::before,
    .card::after {
      content: "";
      position: absolute;
      width: 12px;
      height: 12px;
      border-color: #ff2a2a;
      pointer-events: none;
    }
    .card::before {
      top: -1px;
      left: -1px;
      border-top: 2px solid #ff2a2a;
      border-left: 2px solid #ff2a2a;
      border-radius: 10px 0 0 0;
    }
    .card::after {
      bottom: -1px;
      right: -1px;
      border-bottom: 2px solid #ff2a2a;
      border-right: 2px solid #ff2a2a;
      border-radius: 0 0 10px 0;
    }
    .status { color: #2ecc71; font-size: 0.85rem; margin-bottom: 15px; }
    .hint { color: #aaa; font-size: 0.9rem; line-height: 1.5; }
    .footer-meta {
      margin-top: 26px;
      font-size: 0.7rem;
      letter-spacing: 0.14rem;
      color: #5a606e;
    }
  `;

  function injectStyles() {
    var styleEl = document.createElement("style");
    styleEl.textContent = css;
    document.head.appendChild(styleEl);
  }

  function renderUI() {
    var app = document.getElementById("app");
    if (!app) return;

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
        <div class="intro-meta">
          <span>AKTE #001</span>
          <span>SCAN-MODUS</span>
        </div>
        <div class="scanner-frame">
          <div class="scan-line"></div>
          <div class="intro-terminal" id="terminal-text">&gt; INITIALISIERE ARCHIV...</div>
          <div class="intro-logo" id="intro-logo">CLUE<span style="color:#fff;">_</span>X</div>
        </div>
        <div class="intro-bar-wrap"><div class="intro-bar" id="intro-bar"></div></div>
        <button class="skip-btn" id="skip-intro">ÜBERSPRINGEN &gt;&gt;</button>
      </div>

      <div id="main-content">
        <div class="top-bar"><button class="menu-btn" id="menu-toggle">☰ AKTEN / BÜCHER</button></div>
        <div id="drawer">
          <h4>VERFÜGBARE FÄLLE</h4>
          <div class="book-item"><strong>CLUE_X // FALL 01</strong><span>In Arbeit – Demnächst auf Amazon</span></div>
          <div class="book-item"><strong>CLUE_X // FALL 02</strong><span>Geplant</span></div>
        </div>
        <div class="logo">CLUE<span style="color:#fff;">_</span>X</div>
        <div class="subtitle">INTERAKTIVE KRIMI-AKTEN</div>
        <div class="card">
          <div class="status">● SYSTEM ONLINE // BEREIT ZUM SCANNEN</div>
          <p class="hint">Scanne einen QR-Code aus deinem <strong>CLUE_X</strong>-Buch mit deiner Smartphone-Kamera, um Sprachnachrichten, Beweismittel und interaktive Rätsel zu entschlüsseln.</p>
        </div>
        <div class="footer-meta">ARCHIV-STATUS: AKTIV // VERSCHLÜSSELTE VERBINDUNG</div>
      </div>
    `;
  }

  function addTone(s, t, kind, gainNode, now) {
    var osc = audioCtx.createOscillator();
    var flt = audioCtx.createBiquadFilter();
    osc.type = kind;
    osc.frequency.setValueAtTime(s, now);
    osc.frequency.exponentialRampToValueAtTime(t, now + 4.4);
    flt.type = "lowpass";
    flt.frequency.setValueAtTime(180, now);
    flt.frequency.exponentialRampToValueAtTime(1600, now + 4.5);
    osc.connect(flt);
    flt.connect(gainNode);
    osc.start(now);
    osc.stop(now + 7.0);
  }

  function playBass() {
    try {
      var AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return;
      audioCtx = new AC();
      var now = audioCtx.currentTime;
      var g = audioCtx.createGain();
      g.gain.setValueAtTime(0.01, now);
      g.gain.exponentialRampToValueAtTime(0.45, now + 4.5);
      g.gain.exponentialRampToValueAtTime(0.001, now + 7.0);
      g.connect(audioCtx.destination);
      addTone(55, 36.71, "sawtooth", g, now);
      addTone(65, 73.42, "sawtooth", g, now);
      addTone(82, 110.0, "triangle", g, now);
      addTone(98, 146.83, "triangle", g, now);
      addTone(110, 174.61, "triangle", g, now);
    } catch (e) {}
  }

  function endIntro() {
    if (introTimer) clearTimeout(introTimer);
    try { if (audioCtx) audioCtx.close(); } catch (e) {}
    document.getElementById("intro-screen").style.display = "none";
    document.getElementById("main-content").classList.add("visible");
  }

  function startIntro() {
    document.getElementById("start-screen").style.display = "none";
    document.getElementById("intro-screen").style.display = "flex";
    playBass();
    setTimeout(function () {
      document.getElementById("intro-logo").classList.add("active");
      document.getElementById("intro-bar").style.width = "100%";
    }, 80);
    setTimeout(function () {
      document.getElementById("terminal-text").textContent = "> LADE BEWEISDATEN...";
    }, 2200);
    setTimeout(function () {
      document.getElementById("terminal-text").textContent = "> ZUGRIFF GEWÄHRT // CLUE_X";
    }, 4800);
    introTimer = setTimeout(endIntro, 7000);
  }

  function bindEvents() {
    document.getElementById("open-folder").onclick = startIntro;
    document.getElementById("skip-intro").onclick = endIntro;
    document.getElementById("menu-toggle").onclick = function (e) {
      e.stopPropagation();
      document.getElementById("drawer").classList.toggle("open");
    };
    document.addEventListener("click", function (e) {
      var drawer = document.getElementById("drawer");
      var btn = document.getElementById("menu-toggle");
      if (drawer && btn && !drawer.contains(e.target) && e.target !== btn) {
        drawer.classList.remove("open");
      }
    });
  }

  document.addEventListener("DOMContentLoaded", function () {
    injectStyles();
    renderUI();
    bindEvents();
  });
})();
