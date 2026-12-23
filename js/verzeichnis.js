(function () {
  var AKTEN_VERZEICHNIS = [
    {
      id: "F1-01",
      fall: "FALL 01",
      titel: "Akte 01 – Funkspruch & Foto",
      typ: "Audio + Rätsel",
      status: "In Arbeit",
      beschreibung: "Sprachnachricht abhören und zerrissenes Beweisfoto zusammensetzen."
    },
    {
      id: "F1-02",
      fall: "FALL 01",
      titel: "Akte 02 – Tresor-Code",
      typ: "Code-Knacker",
      status: "Geplant",
      beschreibung: "Zahlenfolge aus den Ermittlungsnotizen entschlüsseln."
    },
    {
      id: "F2-01",
      fall: "FALL 02",
      titel: "Akte 01 – Nachtschicht",
      typ: "Ermittlung",
      status: "Geplant",
      beschreibung: "Erste Akte für den zweiten Fall."
    }
  ];

  function renderVerzeichnis(containerId, gewaehlterFall) {
    var container = document.getElementById(containerId);
    if (!container) return;

    var gefiltert = AKTEN_VERZEICHNIS.filter(function (akte) {
      return !gewaehlterFall || gewaehlterFall === "ALLE" || akte.fall === gewaehlterFall;
    });

    container.innerHTML = gefiltert.map(function (akte) {
      return `
        <div class="book-item" data-akte-id="${akte.id}">
          <strong>[${akte.id}] ${akte.titel}</strong>
          <span>${akte.fall} · ${akte.typ} · ${akte.status}</span>
          <p class="hint" style="margin-top: 6px; font-size: 0.78rem;">${akte.beschreibung}</p>
        </div>
      `;
    }).join("");
  }

  window.ClueXVerzeichnis = {
    daten: AKTEN_VERZEICHNIS,
    render: renderVerzeichnis
  };
})();
