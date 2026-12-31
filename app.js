const stops = [
  {
    location: "Abflug",
    title: "Flug von Frankfurt",
    subtitle: "Von Frankfurt über den Atlantik nach San Francisco!",
    emoji: "✈️",
    map: { x: 170, y: 172, label: "San Francisco" },
    facts: [
      ["🇩🇪", "Der Flug startet am Flughafen Frankfurt"],
      ["🌎", "Wir fliegen über den Atlantik"],
      ["🏙️", "Ankommen werden wir in San Francisco"]
    ],
    scene: "plane"
  },
  {
    location: "San Francisco",
    title: "Musée Mécanique",
    subtitle: "Alte Automaten erwachen zum Leben!",
    emoji: "🎡",
    map: { x: 170, y: 172, label: "Musée" },
    facts: [
      ["🕹️", "An uralten Automaten drehen und staunen"],
      ["🏖️", "Direkt am Hafen mit Blick auf das Wasser"],
      ["🎟️", "Einige Münzspiele warten auf dich"]
    ],
    scene: "arcade"
  },
  {
    location: "San Francisco",
    title: "Tunnel Tops",
    subtitle: "Im Presidio gibt es Berge, Meer und Spiel!",
    emoji: "🌉",
    map: { x: 150, y: 155, label: "Tunnel Tops" },
    facts: [
      ["🌿", "Ein grüner Park über den Straßen"],
      ["🛝", "Große und kleine Spielplätze zum Klettern"],
      ["🌉", "Mit Blick auf die Golden Gate Bridge"]
    ],
    scene: "park"
  },
  {
    location: "San Francisco",
    title: "Fisherman’s Wharf",
    subtitle: "Soweit das Auge reicht: Hafen und Meer!",
    emoji: "⚓",
    map: { x: 180, y: 145, label: "Wharf" },
    facts: [
      ["🚢", "Boote und Schiffe liegen direkt am Pier"],
      ["🦀", "Hier riecht es manchmal nach frischem Essen"],
      ["🍦", "Eine leckere Eispause ist nie weit"]
    ],
    scene: "wharf"
  },
  {
    location: "San Francisco",
    title: "Pier 39",
    subtitle: "Die Seelöwen liegen faul in der Sonne.",
    emoji: "🦭",
    map: { x: 195, y: 138, label: "Pier 39" },
    facts: [
      ["🦭", "Achte auf die echte Seelöwen-Kolonie"],
      ["🔭", "Von der Promenade sieht man weit übers Meer"],
      ["🍿", "Shops und Naschereien laden zum Entdecken"]
    ],
    scene: "seals"
  },
  {
    location: "Abflug",
    title: "Flug nach Phoenix",
    subtitle: "Von der Küste hinein in die Wüste!",
    emoji: "✈️",
    map: { x: 390, y: 245, label: "Phoenix" },
    facts: [
      ["☁️", "Vom Himmel sieht man Wolken und Berge"],
      ["🎒", "Unser Gepäck reist mit uns"],
      ["🌵", "Phoenix liegt in der Sonora-Wüste"]
    ],
    scene: "plane"
  },
  {
    location: "Arizona",
    title: "Phoenix",
    subtitle: "Hier erleben wir mit Blaine tolle Abenteuer.",
    emoji: "☀️",
    map: { x: 430, y: 265, label: "Phoenix" },
    facts: [
      ["🤝", "Zeit und Abenteuer mit Blaine"],
      ["🌵", "Saguaro-Kakteen wachsen hier wild"],
      ["☀️", "In der Sonne ist ein Hut besonders wichtig"]
    ],
    scene: "blaine"
  },
  {
    location: "Arizona",
    title: "Unser Haus mit Pool",
    subtitle: "Hier wohnen wir – mit Pool und Whirlpool!",
    emoji: "🏡",
    map: { x: 448, y: 280, label: "Ferienhaus" },
    facts: [
      ["🏊", "Im kühlen Pool können wir schwimmen"],
      ["♨️", "Im Whirlpool wird Entspannen besonders gemütlich"],
      ["🌴", "Mit Blaine genießen wir den Sonnenschein"]
    ],
    scene: "house"
  },
  {
    location: "Arizona",
    title: "Unser Camper",
    subtitle: "Danach geht unsere Reise auf Rädern weiter.",
    emoji: "🚐",
    map: { x: 420, y: 250, label: "Camper" },
    facts: [
      ["🚐", "Unser neues Zuhause auf Rädern"],
      ["🗺️", "Von hier aus erkunden wir weitere Orte"],
      ["🌅", "Jeden Abend kann ein neuer Platz warten"]
    ],
    scene: "camper"
  },
  {
    location: "Arizona",
    title: "Sedona",
    subtitle: "Die roten Felsen leuchten wie Feuer.",
    emoji: "🪨",
    map: { x: 440, y: 205, label: "Sedona" },
    facts: [
      ["🧭", "Die großen roten Felsen zeigen den Weg"],
      ["🥾", "Kurze Wanderungen bringen tolle Ausblicke"],
      ["🎨", "Bei Sonnenuntergang werden die Berge goldrot"]
    ],
    scene: "sedona"
  },
  {
    location: "Arizona",
    title: "Grand Canyon",
    subtitle: "Ein riesiger Krater in der Erde!",
    emoji: "⛰️",
    map: { x: 425, y: 145, label: "Grand Canyon" },
    facts: [
      ["👀", "Er ist tiefer, als du von oben denkst"],
      ["🌄", "Der Sonnenaufgang ist besonders bunt"],
      ["🦅", "Mit etwas Glück siehst du einen Adler"]
    ],
    scene: "canyon"
  },
  {
    location: "Kalifornien",
    title: "Los Angeles",
    subtitle: "Am Ende warten Sonne und Hollywood.",
    emoji: "🌴",
    map: { x: 315, y: 290, label: "Los Angeles" },
    facts: [
      ["🌴", "Palmengassen führen zum Meer"],
      ["🎬", "Hier werden viele Filme gemacht"],
      ["🏖️", "Mit etwas Zeit geht es an den Strand"]
    ],
    scene: "la"
  }
];

const illustration = document.getElementById("illustration");
const title = document.getElementById("title");
const subtitle = document.getElementById("subtitle");
const eyebrow = document.getElementById("eyebrow");
const funFacts = document.getElementById("funFacts");
const backButton = document.getElementById("backButton");
const nextButton = document.getElementById("nextButton");
const resetButton = document.getElementById("resetButton");
const soundButton = document.getElementById("soundButton");
const progressFill = document.getElementById("progressFill");
const progressText = document.getElementById("progressText");
const routeDots = document.getElementById("routeDots");
const mapPin = document.getElementById("mapPin");
const pinEmoji = document.getElementById("pinEmoji");
const mapMarkers = document.getElementById("mapMarkers");
const routeLine = document.getElementById("routeLine");
const routeShadow = document.getElementById("routeShadow");
const mapTitle = document.getElementById("mapTitle");
const mapStatus = document.getElementById("mapStatus");

let current = Number(localStorage.getItem("roadtrip-position")) || 0;
if (!Number.isInteger(current) || current < 0 || current >= stops.length) {
  current = 0;
}

const scenes = {
  arcade: () => `
    <svg viewBox="0 0 520 350" aria-label="Altes Spielhallenmuseum">
      <circle cx="260" cy="145" r="118" fill="#fff4c9"/>
      <path d="M80 278 Q260 225 440 278 L440 330 L80 330Z" fill="#d6a86e"/>
      <rect x="95" y="70" width="330" height="205" rx="18" fill="#7fc0c9"/>
      <rect x="115" y="90" width="290" height="165" rx="12" fill="#f7f1dc"/>
      ${arcadeMachine(145, 118, "#ef8e5b")}
      ${arcadeMachine(240, 128, "#4aa0a9")}
      ${arcadeMachine(335, 112, "#eebd50")}
      <circle cx="95" cy="105" r="14" fill="#fff" opacity=".7"/>
      <circle cx="420" cy="150" r="22" fill="#fff" opacity=".55"/>
    </svg>`,
  park: () => `
    <svg viewBox="0 0 520 350" aria-label="Park mit Golden-Gate-Blick">
      <circle cx="260" cy="145" r="118" fill="#fff4c9"/>
      <rect x="70" y="225" width="380" height="105" rx="35" fill="#78b58e"/>
      <path d="M40 190 Q130 155 220 180 Q310 205 480 165" fill="none" stroke="#ef8059" stroke-width="10"/>
      <path d="M40 190 Q130 155 220 180 Q310 205 480 165" fill="none" stroke="#8f5a45" stroke-width="5"/>
      ${tree(105, 160, 1)}
      ${tree(420, 145, .8)}
      ${slide(248, 218)}
      <rect x="160" y="272" width="200" height="18" rx="9" fill="#d39a62"/>
      <rect x="175" y="290" width="170" height="12" rx="6" fill="#b97e50"/>
    </svg>`,
  wharf: () => `
    <svg viewBox="0 0 520 350" aria-label="Hafen mit Booten">
      <circle cx="260" cy="145" r="118" fill="#fff4c9"/>
      <rect x="62" y="205" width="396" height="125" rx="20" fill="#71b9c6"/>
      <path d="M95 250 Q160 230 220 250 T345 250 T455 250" fill="none" stroke="#cfeef0" stroke-width="8"/>
      ${boat(145, 178, "#ef8e5b")}
      ${boat(355, 205, "#fff4c9")}
      <rect x="65" y="292" width="390" height="38" rx="14" fill="#8e6b4e"/>
      <circle cx="95" cy="112" r="26" fill="#f8cb62"/>
    </svg>`,
  seals: () => `
    <svg viewBox="0 0 520 350" aria-label="Seelöwen am Pier">
      <circle cx="260" cy="145" r="118" fill="#fff4c9"/>
      <rect x="55" y="215" width="410" height="115" rx="20" fill="#75bac7"/>
      ${seal(155, 260, -8)}
      ${seal(290, 270, 5)}
      ${seal(390, 248, -14)}
      <rect x="90" y="185" width="340" height="18" rx="9" fill="#9a704f"/>
      <path d="M110 185 L140 96 M410 185 L380 96" stroke="#9a704f" stroke-width="8"/>
      <path d="M140 96 H380" stroke="#9a704f" stroke-width="8"/>
    </svg>`,
  plane: () => `
    <svg viewBox="0 0 520 350" aria-label="Flugzeug über den Wolken">
      <rect x="35" y="35" width="450" height="280" rx="140" fill="#a8d8e5"/>
      <circle cx="395" cy="105" r="48" fill="#ffd974"/>
      <g fill="#fff" opacity=".9">
        <ellipse cx="110" cy="245" rx="90" ry="28"/>
        <ellipse cx="290" cy="270" rx="130" ry="32"/>
      </g>
      <g transform="translate(260 172) rotate(-8)">
        <path d="M-145 8 Q-25 -14 120 -20 Q145 -20 155 -8 Q145 4 118 7 L15 19 L-55 62 L-90 58 L-48 16 Z" fill="#fff"/>
        <path d="M-30 12 L35 -68 L61 -66 L45 14Z" fill="#ef8e5b"/>
        <circle cx="84" cy="-5" r="5" fill="#79b2bc"/>
        <circle cx="108" cy="-7" r="5" fill="#79b2bc"/>
      </g>
    </svg>`,
  blaine: () => `
    <svg viewBox="0 0 520 350" aria-label="Abenteuer in Phoenix mit Blaine">
      <rect x="35" y="32" width="450" height="292" rx="145" fill="#f4d8a0"/>
      <circle cx="410" cy="105" r="43" fill="#ffd264"/>
      ${cactus(90, 235, 1)}
      ${cactus(430, 250, .75)}
      <path d="M35 275 Q260 220 485 275 L485 324 L35 324Z" fill="#d39b65"/>
      <g transform="translate(150 155)">
        ${person("#ef8e5b", "#173f49", 0)}
        ${person("#6aa8b6", "#5b4b42", 150)}
        <path d="M-20 155 Q80 125 180 155" fill="none" stroke="#a06f48" stroke-width="10"/>
      </g>
    </svg>`,
  house: () => `
    <svg viewBox="0 0 520 350" aria-label="Ferienhaus mit Pool und Whirlpool">
      <rect x="35" y="32" width="450" height="292" rx="145" fill="#b9dde2"/>
      <circle cx="405" cy="94" r="38" fill="#ffd264"/>
      <rect x="115" y="115" width="290" height="155" rx="12" fill="#fff3d6"/>
      <path d="M95 120 L260 55 L425 120Z" fill="#ef8e5b"/>
      <rect x="205" y="180" width="110" height="90" rx="8" fill="#83b9c4"/>
      <rect x="225" y="198" width="70" height="72" rx="35" fill="#61b4c3"/>
      <rect x="85" y="210" width="150" height="82" rx="28" fill="#63b5c4"/>
      <ellipse cx="160" cy="245" rx="58" ry="24" fill="#d8f1f2"/>
      <rect x="353" y="222" width="96" height="70" rx="32" fill="#63b5c4"/>
      <ellipse cx="401" cy="247" rx="36" ry="19" fill="#d8f1f2"/>
      ${palm(90, 205)}
      ${palm(425, 205)}
    </svg>`,
  camper: () => `
    <svg viewBox="0 0 520 350" aria-label="Wohnmobil in der Wüste">
      <rect x="32" y="32" width="456" height="290" rx="145" fill="#f7dba4"/>
      <circle cx="410" cy="105" r="42" fill="#ffd264"/>
      ${cactus(80, 240, 1)}
      ${cactus(440, 250, .8)}
      <path d="M50 275 Q260 245 470 275 L470 322 L50 322Z" fill="#d39b65"/>
      <g transform="translate(150 150)">
        <rect x="0" y="20" width="230" height="125" rx="18" fill="#fffaf0" stroke="#3f8798" stroke-width="7"/>
        <path d="M145 20 L190 20 L220 55 L220 145 L145 145Z" fill="#bfe3d5"/>
        <rect x="20" y="45" width="95" height="58" rx="8" fill="#85bbc7"/>
        <circle cx="55" cy="145" r="27" fill="#173f49"/>
        <circle cx="55" cy="145" r="12" fill="#bfcfd0"/>
        <circle cx="178" cy="145" r="27" fill="#173f49"/>
        <circle cx="178" cy="145" r="12" fill="#bfcfd0"/>
      </g>
    </svg>`,
  sedona: () => `
    <svg viewBox="0 0 520 350" aria-label="Rote Felsen in Sedona">
      <rect x="35" y="32" width="450" height="292" rx="145" fill="#bbdfe4"/>
      <circle cx="405" cy="95" r="40" fill="#ffd266"/>
      <path d="M35 245 L115 126 L165 245Z" fill="#c66f4d"/>
      <path d="M135 245 L230 92 L300 245Z" fill="#df8156"/>
      <path d="M275 245 L365 130 L455 245Z" fill="#bb6042"/>
      <path d="M35 245 Q250 220 485 248 L485 324 L35 324Z" fill="#9e6b48"/>
      ${cactus(95, 255, .7)}
      ${cactus(430, 260, .55)}
    </svg>`,
  canyon: () => `
    <svg viewBox="0 0 520 350" aria-label="Grand Canyon">
      <rect x="35" y="32" width="450" height="292" rx="145" fill="#bcdde1"/>
      <circle cx="120" cy="95" r="38" fill="#ffd263"/>
      <path d="M35 245 L145 155 L225 220 L320 130 L485 245 L485 324 L35 324Z" fill="#c86848"/>
      <path d="M35 270 L145 205 L225 260 L320 190 L485 270 L485 324 L35 324Z" fill="#994c3d"/>
      <path d="M185 324 Q215 245 260 238 Q305 245 335 324Z" fill="#76513d"/>
      <path d="M60 250 Q210 220 340 244" fill="none" stroke="#ed9b68" stroke-width="7"/>
    </svg>`,
  la: () => `
    <svg viewBox="0 0 520 350" aria-label="Los Angeles mit Palmen">
      <rect x="35" y="32" width="450" height="292" rx="145" fill="#bfe1e5"/>
      <circle cx="390" cy="100" r="44" fill="#ffd268"/>
      <rect x="60" y="230" width="400" height="94" rx="30" fill="#77bbc7"/>
      <path d="M60 230 Q230 214 460 230" fill="none" stroke="#f4d79c" stroke-width="16"/>
      ${palm(125, 238)}
      ${palm(395, 225)}
      <rect x="210" y="205" width="100" height="70" rx="10" fill="#f7edcf"/>
      <path d="M205 205 L260 175 L315 205Z" fill="#ef8e5b"/>
      <text x="260" y="250" text-anchor="middle" font-size="16" font-family="Georgia" fill="#173f49">HOLLYWOOD</text>
    </svg>`
};

function arcadeMachine(x, y, color) {
  return `<g transform="translate(${x} ${y})">
    <path d="M0 20 Q0 0 20 0 H65 Q85 0 85 20 L78 140 H7Z" fill="${color}" stroke="#173f49" stroke-width="5"/>
    <rect x="15" y="18" width="55" height="42" rx="5" fill="#173f49"/>
    <circle cx="42" cy="39" r="8" fill="#ffbf47"/>
    <circle cx="28" cy="82" r="7" fill="#fff"/>
    <rect x="50" y="92" width="12" height="5" rx="2" fill="#173f49"/>
  </g>`;
}

function tree(x, y, scale) {
  return `<g transform="translate(${x} ${y}) scale(${scale})">
    <rect x="-8" y="20" width="16" height="75" rx="8" fill="#876b4d"/>
    <circle cx="0" cy="10" r="42" fill="#5fa276"/>
  </g>`;
}

function slide(x, y) {
  return `<g>
    <rect x="${x}" y="${y}" width="8" height="60" fill="#9c6b45"/>
    <rect x="${x + 60}" y="${y}" width="8" height="60" fill="#9c6b45"/>
    <path d="M${x + 8} ${y + 15} Q${x + 35} ${y + 55} ${x + 60} ${y + 15}" fill="none" stroke="#ef8e5b" stroke-width="12"/>
  </g>`;
}

function boat(x, y, color) {
  return `<g transform="translate(${x} ${y})">
    <path d="M-55 35 Q0 65 55 35 L40 65 H-40Z" fill="${color}" stroke="#173f49" stroke-width="5"/>
    <rect x="-25" y="10" width="50" height="28" rx="5" fill="#fff"/>
    <path d="M0 10 V-35" stroke="#173f49" stroke-width="5"/>
  </g>`;
}

function seal(x, y, angle) {
  return `<g transform="translate(${x} ${y}) rotate(${angle})">
    <ellipse cx="0" cy="0" rx="48" ry="28" fill="#7a6a64"/>
    <circle cx="42" cy="-9" r="19" fill="#7a6a64"/>
    <circle cx="48" cy="-12" r="3" fill="#fff"/>
    <path d="M-42 10 Q-70 35 -92 20" fill="none" stroke="#7a6a64" stroke-width="10"/>
  </g>`;
}

function cactus(x, y, scale) {
  return `<g transform="translate(${x} ${y}) scale(${scale})">
    <rect x="-9" y="0" width="18" height="75" rx="9" fill="#527f64"/>
    <path d="M-8 38 Q-38 38 -38 10" fill="none" stroke="#527f64" stroke-width="12"/>
    <path d="M10 52 Q38 52 38 25" fill="none" stroke="#527f64" stroke-width="12"/>
  </g>`;
}

function person(shirt, hair, x) {
  return `<g transform="translate(${x} 0)">
    <circle cx="25" cy="45" r="28" fill="#d6a47a"/>
    <path d="M0 40 Q25 3 50 40 Q48 18 25 10 Q2 18 0 40Z" fill="${hair}"/>
    <path d="M-5 145 Q25 118 55 145 L58 190 H-8Z" fill="${shirt}"/>
    <rect x="0" y="82" width="50" height="70" rx="18" fill="${shirt}"/>
    <circle cx="16" cy="48" r="3" fill="#173f49"/>
    <circle cx="34" cy="48" r="3" fill="#173f49"/>
  </g>`;
}

function palm(x, y) {
  return `<g transform="translate(${x} ${y})">
    <path d="M0 0 Q12 55 5 105" fill="none" stroke="#7b6446" stroke-width="16"/>
    <g transform="translate(5 0)">
      <path d="M0 0 Q-58 -35 -92 -5" fill="none" stroke="#4f8d63" stroke-width="12"/>
      <path d="M0 0 Q-45 -60 -82 -45" fill="none" stroke="#4f8d63" stroke-width="12"/>
      <path d="M0 0 Q55 -48 92 -20" fill="none" stroke="#4f8d63" stroke-width="12"/>
      <path d="M0 0 Q45 -58 78 -55" fill="none" stroke="#4f8d63" stroke-width="12"/>
    </g>
  </g>`;
}

function render() {
  const stop = stops[current];
  illustration.innerHTML = scenes[stop.scene]();
  illustration.style.animation = "none";
  requestAnimationFrame(() => {
    illustration.style.animation = "";
  });
  eyebrow.textContent = stop.location;
  title.textContent = stop.title;
  subtitle.textContent = stop.subtitle;
  pinEmoji.textContent = stop.emoji;
  funFacts.innerHTML = stop.facts.map(([icon, text]) =>
    `<div class="fact"><span class="fact-icon">${icon}</span><span>${text}</span></div>`
  ).join("");

  backButton.disabled = current === 0;
  nextButton.innerHTML = current === stops.length - 1
    ? "<span>Noch mal</span><span aria-hidden=\"true\">↻</span>"
    : "<span>Weiter</span><span aria-hidden=\"true\">→</span>";

  const progress = (current / (stops.length - 1)) * 100;
  progressFill.style.width = `${progress}%`;
  progressText.textContent = `Etappe ${current + 1} von ${stops.length}`;

  routeDots.innerHTML = stops.map((_, index) =>
    `<span class="route-dot ${index < current ? "done" : ""} ${index === current ? "active" : ""}"></span>`
  ).join("");

  const points = stops.map(item => item.map);
  const routePoints = points.slice(0, current + 1);
  const d = routePoints.map((point, index) =>
    `${index === 0 ? "M" : "L"} ${point.x} ${point.y}`
  ).join(" ");
  routeLine.setAttribute("d", d);
  routeShadow.setAttribute("d", d);

  mapMarkers.innerHTML = points.map((point, index) => {
    const currentClass = index === current ? "current" : "";
    return `<g>
      <circle class="marker ${currentClass}" cx="${point.x}" cy="${point.y}" r="${index === current ? 12 : 7}"/>
      ${index === current || index === stops.length - 1
        ? `<text class="marker-label" x="${point.x}" y="${point.y - 18}" text-anchor="middle">${point.label}</text>`
        : ""}
    </g>`;
  }).join("");

  const mapX = (stop.map.x / 860) * 100;
  const mapY = (stop.map.y / 430) * 100;
  mapPin.style.left = `${mapX}%`;
  mapPin.style.top = `${mapY}%`;
  mapTitle.textContent = current < 4 ? "San Francisco entdecken" : "Auf dem Weg durch den Westen";
  mapStatus.textContent = stop.location;
  localStorage.setItem("roadtrip-position", String(current));
}

backButton.addEventListener("click", () => {
  if (current > 0) {
    current--;
    render();
  }
});

nextButton.addEventListener("click", () => {
  if (current < stops.length - 1) {
    current++;
  } else {
    current = 0;
  }
  render();
});

resetButton.addEventListener("click", () => {
  current = 0;
  render();
});

soundButton.addEventListener("click", () => {
  const stop = stops[current];
  const text = `${stop.title}. ${stop.subtitle} ${stop.facts.map(([, fact]) => fact).join(". ")}`;
  if (!("speechSynthesis" in window)) return;
  window.speechSynthesis.cancel();
  const utterance = new SpeechSynthesisUtterance(text);
  utterance.lang = "de-DE";
  utterance.rate = 0.92;
  window.speechSynthesis.speak(utterance);
});

render();
