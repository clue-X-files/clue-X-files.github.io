(function () {
  var introTimer = null;
  var audioCtx = null;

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
    var intro = document.getElementById("intro-screen");
    var main = document.getElementById("main-content");
    if (intro) intro.style.display = "none";
    if (main) main.classList.add("visible");
  }

  function startIntro() {
    var startScreen = document.getElementById("start-screen");
    var introScreen = document.getElementById("intro-screen");
    if (startScreen) startScreen.style.display = "none";
    if (introScreen) introScreen.style.display = "flex";
    playBass();
    setTimeout(function () {
      var logo = document.getElementById("intro-logo");
      var bar = document.getElementById("intro-bar");
      if (logo) logo.classList.add("active");
      if (bar) bar.style.width = "100%";
    }, 80);
    setTimeout(function () {
      var term = document.getElementById("terminal-text");
      if (term) term.textContent = "> LADE BEWEISDATEN...";
    }, 2200);
    setTimeout(function () {
      var term = document.getElementById("terminal-text");
      if (term) term.textContent = "> ZUGRIFF GEWÄHRT // CLUE_X";
    }, 4800);
    introTimer = setTimeout(endIntro, 7000);
  }

  window.ClueXIntro = {
    bind: function () {
      var openBtn = document.getElementById("open-folder");
      var skipBtn = document.getElementById("skip-intro");
      if (openBtn) openBtn.onclick = startIntro;
      if (skipBtn) skipBtn.onclick = endIntro;
    }
  };
})();
