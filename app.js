/* ================= ESTADO GLOBAL ================= */
let lang = "es";
let currentSceneIdx = 0;
let activeDialogueNpc = null;
let activeDialogueStep = 0;

// Progreso de la historia del 7 de septiembre
const storyFlags = {
  sawNammi: false,
  photoTaken: false,
  carryingSuitcase: false,
  crossedStreet: false,
  playedPhoneGame: false
};

/* ================= TEXTOS DE INTERFAZ ================= */
const uiStrings = {
  es: {
    date: "7 DE SEPTIEMBRE – 25 DE NOVIEMBRE, 2026",
    title: "Nuestra Historia",
    desc: "Desde el primer momento en que Darlyng vio a la chica más linda del mundo dentro del edificio en Santo Domingo, hasta cada kilómetro rumbo a Higüey.",
    startMain: "Iniciar Nuestra Historia",
    startSide: "Historias Aparte / Días Randoms",
    backMenu: "← Menú",
    switchScene: "Siguiente escena →",
    interact: "Interactuar",
    continueBtn: "Continuar",
    closeBtn: "Cerrar",
    takePhotoBtn: "📸 Tomar foto con maletas",
    openPhoneBtn: "📱 Jugar 0 Mata 0",
    nextChapterBtn: "Iniciar lo próximo (Higüey) →",
    tip: "WASD / Flechas para moverte · E para interactuar",
    noOneNear: "Camina cerca de alguien o de la salida a la derecha para interactuar."
  },
  en: {
    date: "SEPTEMBER 7 – NOVEMBER 25, 2026",
    title: "Our Story",
    desc: "From the very first moment Darlyng saw the prettiest girl in the world inside the building in Santo Domingo, to every mile toward Higüey.",
    startMain: "Start Our Story",
    startSide: "Side Stories / Random Days",
    backMenu: "← Menu",
    switchScene: "Next scene →",
    interact: "Interact",
    continueBtn: "Continue",
    closeBtn: "Close",
    takePhotoBtn: "📸 Take photo with luggage",
    openPhoneBtn: "📱 Play Tic-Tac-Toe",
    nextChapterBtn: "Start what's next (Higüey) →",
    tip: "WASD / Arrows to move · E to interact",
    noOneNear: "Walk closer to someone or the right exit to interact."
  }
};

/* ================= ESCENAS (6 ETAPAS JUGABLES) ================= */
const scenes = [
  {
    id: "afs-building",
    title: {
      es: "1. Santo Domingo · Dentro del edificio AFS",
      en: "1. Santo Domingo · Inside AFS Building"
    },
    type: "building",
    hasTraffic: false,
    npcs: [
      {
        id: "nammi-building",
        name: { es: "Nammigris", en: "Nammigris" },
        x: 520,
        y: 392,
        skin: "#ffe2ce",
        hair: "#e5be53",
        shirt: "#24324d",
        hasBackpack: true,
        wantsToTalk: true,
        moodLabel: {
          es: "Primera vez que nos vimos · Casi no sabía español",
          en: "First time we met · Barely knew Spanish"
        },
        dialogue: {
          es: [
            "En ese momento Darlyng vio a la chica más linda del mundo. Allí estaba Nammigris con su mochila puesta, su maleta grande rosa arriba y blanca abajo, y su maleta pequeña negra.",
            "Nammigris: «Hola... eh...» (Sonríe con timidez; todavía no sabía hablar español y se comunicaban con gestos y palabras sueltas). Ahora tómense la foto de recuerdo y lleva su maleta hacia la derecha."
          ],
          en: [
            "In that moment Darlyng saw the prettiest girl in the world. There stood Nammigris wearing her backpack, with her large pink-top & white-bottom suitcase and her small black suitcase.",
            "Nammigris: 'Hola... uh...' (She smiles shyly; she didn't know how to speak Spanish yet, so they communicated with gestures and single words). Now take a photo together and carry her suitcase to the right."
          ]
        }
      },
      {
        id: "mom-building",
        name: { es: "Madre", en: "Mom" },
        x: 340,
        y: 395,
        skin: "#c98b5b",
        hair: "#5c3822",
        shirt: "#253149",
        wantsToTalk: true,
        moodLabel: { es: "Feliz por conocerla", en: "Happy to meet her" },
        dialogue: {
          es: [
            "¡Qué hermosa es! Tómense la foto aquí con sus maletas antes de salir a cruzar la calle hacia la RAV4 blanca."
          ],
          en: [
            "She's so lovely! Take a photo here with her luggage before heading out to cross the street to the white RAV4."
          ]
        }
      }
    ]
  },
  {
    id: "cross-street",
    title: {
      es: "2. Minijuego · Cruza hacia la RAV4 blanca",
      en: "2. Minigame · Cross to the White RAV4"
    },
    type: "crossing",
    hasTraffic: true,
    npcs: [
      {
        id: "rav4-target",
        name: { es: "RAV4 Blanca de Madre", en: "Mom's White RAV4" },
        x: 780,
        y: 192,
        isVehicle: true,
        wantsToTalk: true,
        moodLabel: { es: "Lista para salir rumbo a Higüey", en: "Ready to head to Higüey" },
        dialogue: {
          es: [
            "¡Lograron cruzar el tapón de Santo Domingo con las maletas! Suban a la Toyota RAV4 blanca."
          ],
          en: [
            "You made it across the Santo Domingo traffic with the luggage! Hop into the white Toyota RAV4."
          ]
        }
      }
    ]
  },
  {
    id: "inside-rav4",
    title: {
      es: "3. En ruta · Dentro de la RAV4 blanca",
      en: "3. On the Road · Inside the White RAV4"
    },
    type: "car-interior",
    hasTraffic: false,
    npcs: [
      {
        id: "nammi-car",
        name: { es: "Nammigris", en: "Nammigris" },
        x: 560,
        y: 375,
        skin: "#ffe2ce",
        hair: "#e5be53",
        shirt: "#24324d",
        wantsToTalk: true,
        moodLabel: { es: "Jugando en el teléfono en el viaje", en: "Playing on the phone during the ride" },
        dialogue: {
          es: [
            "Como todavía no hablábamos mucho español en ese primer viaje, sacaste tu teléfono para jugar juntos «0 Mata 0» mientras tu madre manejaba la RAV4."
          ],
          en: [
            "Since we still didn't speak much Spanish on that first ride, you pulled out your phone to play Tic-Tac-Toe together while your mom drove the RAV4."
          ]
        }
      },
      {
        id: "dad-car",
        name: { es: "Padre", en: "Dad" },
        x: 340,
        y: 375,
        skin: "#c98b5b",
        hair: "#171413",
        shirt: "#1f2937",
        wantsToTalk: false,
        moodLabel: { es: "Pendiente a la carretera", en: "Watching the highway" },
        refusal: {
          es: "Tu padre va atento a la carretera mirando hacia adelante y prefiere no hablar ahora mismo.",
          en: "Your dad is focused on the highway ahead and prefers not to talk right now."
        },
        dialogue: { es: ["..."], en: ["..."] }
      }
    ]
  },
  {
    id: "parador",
    title: {
      es: "4. Parada en el camino · Comiendo en el Parador",
      en: "4. Road Stop · Eating at the Parador"
    },
    type: "parador",
    hasTraffic: false,
    npcs: [
      {
        id: "nammi-parador",
        name: { es: "Nammigris", en: "Nammigris" },
        x: 565,
        y: 388,
        skin: "#ffe2ce",
        hair: "#e5be53",
        shirt: "#24324d",
        wantsToTalk: true,
        moodLabel: { es: "Probando comida dominicana", en: "Trying Dominican food" },
        dialogue: {
          es: [
            "Nammigris señala el plato con una sonrisa: «Rico... muy bueno». Poco a poco iba aprendiendo sus primeras palabras en español mientras comíamos juntos."
          ],
          en: [
            "Nammigris points at the plate with a smile: 'Rico... muy bueno.' Little by little she was learning her first Spanish words while we ate together."
          ]
        }
      },
      {
        id: "mom-parador",
        name: { es: "Madre", en: "Mom" },
        x: 365,
        y: 390,
        skin: "#c98b5b",
        hair: "#5c3822",
        shirt: "#253149",
        wantsToTalk: true,
        moodLabel: { es: "En la mesa del parador", en: "At the parador table" },
        dialogue: {
          es: [
            "Cuando terminemos de comer aquí en el parador, seguimos directo a dejarla en casa de Steysy."
          ],
          en: [
            "Once we finish eating here at the parador, we'll head straight to drop her off at Steysy's house."
          ]
        }
      }
    ]
  },
  {
    id: "steysy-house",
    title: {
      es: "5. Llegada · Casa de Steysy (Higüey)",
      en: "5. Arrival · Steysy's House (Higüey)"
    },
    type: "steysy-arrival",
    hasTraffic: false,
    npcs: [
      {
        id: "nammi-steysy",
        name: { es: "Nammigris", en: "Nammigris" },
        x: 540,
        y: 392,
        skin: "#ffe2ce",
        hair: "#e5be53",
        shirt: "#24324d",
        hasBackpack: true,
        wantsToTalk: true,
        moodLabel: { es: "Con sus maletas en casa de Steysy", en: "With her luggage at Steysy's house" },
        dialogue: {
          es: [
            "Bajamos su maleta grande rosa y blanca, la negra pequeña y su mochila. La dejamos instalada en casa de Steysy... y ahí apenas comenzaba nuestra historia."
          ],
          en: [
            "We unloaded her big pink-and-white suitcase, the small black one, and her backpack. We got her settled at Steysy's house... and our story was just beginning."
          ]
        }
      },
      {
        id: "steysy-door",
        name: { es: "Steysy", en: "Steysy" },
        x: 695,
        y: 392,
        skin: "#d49e76",
        hair: "#2c1f18",
        shirt: "#3b2336",
        wantsToTalk: true,
        moodLabel: { es: "Recibiéndola en la casa", en: "Welcoming her at the house" },
        dialogue: {
          es: [
            "Aquí ya se queda instalada. ¡Ahora sí empieza todo lo que viene después en Higüey!"
          ],
          en: [
            "She's all settled in here now. Everything that comes next in Higüey starts right here!"
          ]
        }
      }
    ]
  },
  {
    id: "higuey-next",
    title: {
      es: "6. Lo Próximo · Tarde en Higüey, Camry 2010 y Wendy's",
      en: "6. What's Next · Afternoon in Higüey, 2010 Camry & Wendy's"
    },
    type: "higuey-camry",
    hasTraffic: false,
    npcs: [
      {
        id: "nammi-higuey",
        name: { es: "Nammigris", en: "Nammigris" },
        x: 560,
        y: 392,
        skin: "#ffe2ce",
        hair: "#e5be53",
        shirt: "#24324d",
        wantsToTalk: true,
        moodLabel: { es: "Ya habla mucho más español", en: "Speaks way more Spanish now" },
        dialogue: {
          es: [
            "¡Mira cuánto español aprendí desde aquel primer día en el edificio! ¿Vamos en el Camry 2010 de Óscar a Wendy's?"
          ],
          en: [
            "Look how much Spanish I've learned since that first day in the building! Shall we take Óscar's 2010 Camry to Wendy's?"
          ]
        }
      },
      {
        id: "steysy-angry",
        name: { es: "Steysy", en: "Steysy" },
        x: 280,
        y: 395,
        skin: "#d49e76",
        hair: "#2c1f18",
        shirt: "#3b2336",
        wantsToTalk: false,
        moodLabel: { es: "No quiere hablar", en: "Doesn't want to talk" },
        refusal: {
          es: "Steysy está molesta y no quiere hablar contigo en este momento.",
          en: "Steysy is upset and doesn't want to talk to you right now."
        },
        dialogue: { es: ["..."], en: ["..."] }
      },
      {
        id: "esterling-angry",
        name: { es: "Esterling", en: "Esterling" },
        x: 355,
        y: 398,
        skin: "#6e442b",
        hair: "#1c1918",
        shirt: "#1e222b",
        wantsToTalk: false,
        moodLabel: { es: "No quiere hablar", en: "Doesn't want to talk" },
        refusal: {
          es: "Esterling se queda serio y tampoco quiere hablar ahora.",
          en: "Esterling stays serious and doesn't want to talk either."
        },
        dialogue: { es: ["..."], en: ["..."] }
      }
    ]
  }
];

/* ================= REFERENCIAS DOM ================= */
const startScreen = document.getElementById("start-screen");
const gameScreen = document.getElementById("game-screen");
const canvas = document.getElementById("game-canvas");
const ctx = canvas.getContext("2d");

const btnEs = document.getElementById("btn-es");
const btnEn = document.getElementById("btn-en");
const btnStartMain = document.getElementById("btn-start-main");
const btnStartSide = document.getElementById("btn-start-side");
const btnBackMenu = document.getElementById("btn-back-menu");
const btnGameLang = document.getElementById("btn-game-lang");
const btnSwitchScene = document.getElementById("btn-switch-scene");
const btnInteract = document.getElementById("btn-interact");

const sceneTitlePill = document.getElementById("scene-title-pill");
const nearbyHint = document.getElementById("nearby-hint");
const cameraFlash = document.getElementById("camera-flash");
const photoModal = document.getElementById("photo-modal");
const btnClosePhoto = document.getElementById("btn-close-photo");

const tttModal = document.getElementById("ttt-modal");
const tttBoardEl = document.getElementById("ttt-board");
const tttStatusEl = document.getElementById("ttt-status");
const btnCloseTtt = document.getElementById("btn-close-ttt");
const btnTttReset = document.getElementById("btn-ttt-reset");
const btnTttDriveOn = document.getElementById("btn-ttt-drive-on");

const dialogueCard = document.getElementById("dialogue-card");
const dlgSpeaker = document.getElementById("dlg-speaker");
const dlgMood = document.getElementById("dlg-mood");
const dlgText = document.getElementById("dlg-text");
const btnCloseDlg = document.getElementById("btn-close-dlg");
const btnNextLine = document.getElementById("btn-next-line");
const btnActionExtra = document.getElementById("btn-action-extra");

/* ================= JUGADOR (DARLYNG) Y CONTROLES ================= */
const player = {
  x: 150,
  y: 395,
  speed: 4.3,
  skin: "#d59868",
  hair: "#171413",
  shirt: "#181c26"
};

const moveKeys = { up: false, down: false, left: false, right: false };

/* ================= TRÁFICO CADA 2 SEGUNDOS ================= */
const cars = [];
const carPalette = ["#ef4444", "#f59e0b", "#38bdf8", "#a855f7", "#10b981", "#f97316"];

function spawnTrafficCar() {
  const scene = scenes[currentSceneIdx];
  if (!scene || !scene.hasTraffic) return;
  if (cars.some((c) => c.x < 120)) return;

  cars.push({
    x: -105,
    y: 288,
    w: 84,
    h: 34,
    speed: 2.1,
    color: carPalette[Math.floor(Math.random() * carPalette.length)]
  });
}

setInterval(spawnTrafficCar, 2000);

/* ================= MINIJUEGO 0 MATA 0 (TIC-TAC-TOE) ================= */
let tttCells = Array(9).fill("");
let tttGameOver = false;

function checkTttWinner(board) {
  const wins = [
    [0, 1, 2], [3, 4, 5], [6, 7, 8],
    [0, 3, 6], [1, 4, 7], [2, 5, 8],
    [0, 4, 8], [2, 4, 6]
  ];
  for (const [a, b, c] of wins) {
    if (board[a] && board[a] === board[b] && board[a] === board[c]) {
      return board[a];
    }
  }
  return board.includes("") ? null : "draw";
}

function resetTttGame() {
  tttCells = Array(9).fill("");
  tttGameOver = false;
  tttStatusEl.textContent =
    lang === "es" ? "Tu turno (X) contra Nammigris (O)" : "Your turn (X) vs Nammigris (O)";
  renderTttBoard();
}

function handleTttMove(idx) {
  if (tttGameOver || tttCells[idx] !== "") return;
  tttCells[idx] = "X";
  let result = checkTttWinner(tttCells);

  if (!result) {
    const empty = tttCells.map((v, i) => (v === "" ? i : -1)).filter((i) => i !== -1);
    if (empty.length > 0) {
      const pick = empty[Math.floor(Math.random() * empty.length)];
      tttCells[pick] = "O";
    }
    result = checkTttWinner(tttCells);
  }

  if (result) {
    tttGameOver = true;
    storyFlags.playedPhoneGame = true;
    if (result === "X") {
      tttStatusEl.textContent = lang === "es" ? "¡Ganaste esta ronda! 🎉" : "You won this round! 🎉";
    } else if (result === "O") {
      tttStatusEl.textContent = lang === "es" ? "¡Nammigris ganó esta vez! 😄" : "Nammigris won this time! 😄";
    } else {
      tttStatusEl.textContent = lang === "es" ? "¡Empate en 0 Mata 0!" : "It's a tie!";
    }
  }
  renderTttBoard();
}

function renderTttBoard() {
  tttBoardEl.innerHTML = "";
  tttCells.forEach((val, idx) => {
    const cell = document.createElement("button");
    cell.type = "button";
    cell.className = `ttt-cell ${val.toLowerCase()}`;
    cell.textContent = val;
    cell.addEventListener("click", () => handleTttMove(idx));
    tttBoardEl.appendChild(cell);
  });
}

function openTttModal() {
  closeDialogue();
  tttModal.classList.remove("hidden");
  resetTttGame();
}

/* ================= IDIOMA Y NAVEGACIÓN ================= */
function applyLanguage() {
  const t = uiStrings[lang];
  document.documentElement.lang = lang;

  document.getElementById("ui-date").textContent = t.date;
  document.getElementById("ui-title").textContent = t.title;
  document.getElementById("ui-desc").textContent = t.desc;
  btnStartMain.textContent = t.startMain;
  btnStartSide.textContent = t.startSide;

  btnBackMenu.textContent = t.backMenu;
  btnSwitchScene.textContent = t.switchScene;
  btnInteract.textContent = t.interact;
  document.getElementById("controls-tip").textContent = t.tip;

  document.getElementById("photo-caption").textContent =
    lang === "es"
      ? "Nuestra primera foto juntos con sus maletas: la grande rosa y blanca, la negra pequeña y su mochila."
      : "Our first photo together with her luggage: the big pink-and-white one, the small black one, and her backpack.";
  btnClosePhoto.textContent =
    lang === "es" ? "Guardar recuerdo y tomar maleta" : "Save memory & grab suitcase";

  document.getElementById("ttt-title").textContent =
    lang === "es" ? "Teléfono de Darlyng · 0 Mata 0" : "Darlyng's Phone · Tic-Tac-Toe";
  btnTttReset.textContent = lang === "es" ? "Nueva partida" : "New game";
  btnTttDriveOn.textContent = lang === "es" ? "Llegar al Parador →" : "Arrive at Parador →";

  btnEs.classList.toggle("active", lang === "es");
  btnEn.classList.toggle("active", lang === "en");

  const scene = scenes[currentSceneIdx];
  sceneTitlePill.textContent = scene.title[lang];

  if (!dialogueCard.classList.contains("hidden") && activeDialogueNpc) {
    renderDialogueBox();
  }
}

function enterGame(sceneIdx) {
  currentSceneIdx = sceneIdx;
  cars.length = 0;
  closeDialogue();
  photoModal.classList.add("hidden");
  tttModal.classList.add("hidden");

  const scene = scenes[currentSceneIdx];
  if (scene.type === "crossing") {
    // Empieza abajo en la acera para cruzar la calle hacia arriba (RAV4 blanca)
    player.x = 220;
    player.y = 445;
    spawnTrafficCar();
  } else {
    player.x = 150;
    player.y = 395;
  }

  startScreen.classList.add("hidden");
  gameScreen.classList.remove("hidden");
  applyLanguage();
}

function returnToMenu() {
  closeDialogue();
  gameScreen.classList.add("hidden");
  startScreen.classList.remove("hidden");
}

/* ================= INTERACCIÓN Y DIÁLOGOS ================= */
function findNearestNpc() {
  const scene = scenes[currentSceneIdx];
  let closest = null;
  let minDist = 86;

  for (const npc of scene.npcs) {
    const d = Math.hypot(npc.x - player.x, npc.y - player.y);
    if (d < minDist) {
      minDist = d;
      closest = npc;
    }
  }
  return closest;
}

function closeDialogue() {
  dialogueCard.classList.add("hidden");
  btnActionExtra.classList.add("hidden");
  activeDialogueNpc = null;
  activeDialogueStep = 0;
}

function renderDialogueBox() {
  const t = uiStrings[lang];
  if (!activeDialogueNpc) return;

  dlgSpeaker.textContent = activeDialogueNpc.name[lang];
  dlgMood.textContent = `· ${activeDialogueNpc.moodLabel[lang]}`;
  btnActionExtra.classList.add("hidden");

  if (!activeDialogueNpc.wantsToTalk) {
    dlgText.textContent = activeDialogueNpc.refusal[lang];
    btnNextLine.textContent = t.closeBtn;
    return;
  }

  const lines = activeDialogueNpc.dialogue[lang];
  dlgText.textContent = lines[activeDialogueStep] || lines[0];

  // Botones especiales según la escena
  if (activeDialogueNpc.id === "nammi-building") {
    storyFlags.sawNammi = true;
    btnActionExtra.classList.remove("hidden");
    btnActionExtra.textContent = t.takePhotoBtn;
  } else if (activeDialogueNpc.id === "nammi-car") {
    btnActionExtra.classList.remove("hidden");
    btnActionExtra.textContent = t.openPhoneBtn;
  } else if (activeDialogueNpc.id === "steysy-door" || activeDialogueNpc.id === "nammi-steysy") {
    btnActionExtra.classList.remove("hidden");
    btnActionExtra.textContent = t.nextChapterBtn;
  }

  btnNextLine.textContent = activeDialogueStep < lines.length - 1 ? t.continueBtn : t.closeBtn;
}

function triggerInteract() {
  const scene = scenes[currentSceneIdx];

  // Si estamos en el edificio y llegamos a la salida derecha después de verla
  if (scene.type === "building" && player.x > 840 && dialogueCard.classList.contains("hidden")) {
    storyFlags.carryingSuitcase = true;
    enterGame(1); // Pasa al minijuego de cruzar la calle
    return;
  }

  // Si estamos en el parador y vamos a la derecha, pasamos a la casa de Steysy
  if (scene.type === "parador" && player.x > 840 && dialogueCard.classList.contains("hidden")) {
    enterGame(4);
    return;
  }

  if (!dialogueCard.classList.contains("hidden")) {
    if (activeDialogueNpc && activeDialogueNpc.id === "rav4-target") {
      enterGame(2); // Entra a la RAV4 blanca
      return;
    }
    if (activeDialogueNpc && activeDialogueNpc.wantsToTalk) {
      const lines = activeDialogueNpc.dialogue[lang];
      if (activeDialogueStep < lines.length - 1) {
        activeDialogueStep += 1;
        renderDialogueBox();
        return;
      }
    }
    closeDialogue();
    return;
  }

  const npc = findNearestNpc();
  if (!npc) {
    activeDialogueNpc = null;
    dialogueCard.classList.remove("hidden");
    dlgSpeaker.textContent = "Nuestra Historia";
    dlgMood.textContent = "";
    dlgText.textContent = uiStrings[lang].noOneNear;
    btnNextLine.textContent = uiStrings[lang].closeBtn;
    return;
  }

  activeDialogueNpc = npc;
  activeDialogueStep = 0;
  dialogueCard.classList.remove("hidden");
  renderDialogueBox();
}

/* ================= DIBUJO DE MALETAS Y VEHÍCULOS ================= */
function drawLuggageSet(x, y, includeBig = true) {
  if (includeBig) {
    // Maleta grande: arriba rosa, abajo blanca
    ctx.fillStyle = "#f472b6";
    ctx.beginPath();
    ctx.roundRect(x, y - 44, 26, 22, 4);
    ctx.fill();

    ctx.fillStyle = "#f8fafc";
    ctx.beginPath();
    ctx.roundRect(x, y - 22, 26, 24, 4);
    ctx.fill();

    // Asa
    ctx.strokeStyle = "#94a3b8";
    ctx.lineWidth = 2;
    ctx.strokeRect(x + 8, y - 54, 10, 10);
  }

  // Maleta pequeña negra
  const blackX = includeBig ? x + 31 : x;
  ctx.fillStyle = "#18181b";
  ctx.beginPath();
  ctx.roundRect(blackX, y - 28, 19, 30, 4);
  ctx.fill();
  ctx.strokeStyle = "#94a3b8";
  ctx.lineWidth = 2;
  ctx.strokeRect(blackX + 5, y - 36, 9, 8);
}

function drawWhiteRav4(x, y, scale = 1) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(scale, scale);

  // Sombra
  ctx.fillStyle = "rgba(0,0,0,0.35)";
  ctx.beginPath();
  ctx.ellipse(90, 62, 88, 10, 0, 0, Math.PI * 2);
  ctx.fill();

  // Carrocería SUV blanca (Toyota RAV4)
  ctx.fillStyle = "#f8fafc";
  ctx.beginPath();
  ctx.roundRect(0, 16, 180, 40, 12);
  ctx.fill();

  // Cabina SUV
  ctx.fillStyle = "#e2e8f0";
  ctx.beginPath();
  ctx.roundRect(22, -4, 126, 26, 10);
  ctx.fill();

  // Ventanas polarizadas
  ctx.fillStyle = "#1e293b";
  ctx.fillRect(32, 1, 46, 16);
  ctx.fillRect(84, 1, 52, 16);

  // Ruedas
  ctx.fillStyle = "#0f172a";
  ctx.beginPath();
  ctx.arc(38, 56, 16, 0, Math.PI * 2);
  ctx.arc(142, 56, 16, 0, Math.PI * 2);
  ctx.fill();

  ctx.fillStyle = "#94a3b8";
  ctx.beginPath();
  ctx.arc(38, 56, 7, 0, Math.PI * 2);
  ctx.arc(142, 56, 7, 0, Math.PI * 2);
  ctx.fill();

  ctx.fillStyle = "#0f172a";
  ctx.font = "800 11px system-ui, sans-serif";
  ctx.textAlign = "center";
  ctx.fillText("RAV4", 90, 40);

  ctx.restore();
}

/* ================= DIBUJO DE ESCENARIOS ================= */
function drawBuildingInterior() {
  // Paredes interiores del edificio AFS
  ctx.fillStyle = "#1e2638";
  ctx.fillRect(0, 0, canvas.width, 355);

  // Ventanales panorámicos con edificios de Santo Domingo afuera
  ctx.fillStyle = "#294166";
  ctx.fillRect(70, 45, 580, 210);
  ctx.fillStyle = "#162033";
  ctx.fillRect(105, 85, 75, 170);
  ctx.fillRect(210, 62, 95, 193);
  ctx.fillRect(335, 95, 80, 160);
  ctx.fillRect(445, 70, 110, 185);

  // Marcos de ventana
  ctx.strokeStyle = "#475569";
  ctx.lineWidth = 6;
  ctx.strokeRect(70, 45, 580, 210);
  ctx.beginPath();
  ctx.moveTo(260, 45);
  ctx.lineTo(260, 255);
  ctx.moveTo(455, 45);
  ctx.lineTo(455, 255);
  ctx.stroke();

  // Letrero AFS International
  ctx.fillStyle = "#0f172a";
  ctx.fillRect(685, 75, 195, 54);
  ctx.strokeStyle = "#e2b857";
  ctx.lineWidth = 2;
  ctx.strokeRect(685, 75, 195, 54);
  ctx.fillStyle = "#fde68a";
  ctx.font = "800 13px system-ui, sans-serif";
  ctx.textAlign = "center";
  ctx.fillText("AFS INTERNATIONAL", 782, 100);
  ctx.fillStyle = "#cbd5e1";
  ctx.font = "600 11px system-ui, sans-serif";
  ctx.fillText("Santo Domingo", 782, 117);

  // Puerta de salida a la derecha
  ctx.fillStyle = "#334155";
  ctx.fillRect(855, 165, 85, 190);
  ctx.fillStyle = "#fde68a";
  ctx.font = "700 12px system-ui, sans-serif";
  ctx.fillText(lang === "es" ? "SALIDA →" : "EXIT →", 897, 154);

  // Piso interior
  ctx.fillStyle = "#2d3548";
  ctx.fillRect(0, 355, canvas.width, canvas.height - 355);

  // Maletas junto a Nammigris (si Darlyng aún no las lleva)
  drawLuggageSet(562, 430, !storyFlags.carryingSuitcase);
}

function drawCrossingStreetScene() {
  // Edificios al fondo
  ctx.fillStyle = "#182338";
  ctx.fillRect(0, 0, canvas.width, 165);
  ctx.fillStyle = "#22314d";
  ctx.fillRect(40, 25, 120, 140);
  ctx.fillRect(190, 10, 140, 155);
  ctx.fillRect(360, 30, 130, 135);
  ctx.fillRect(520, 15, 150, 150);

  // Acera superior (donde está parqueada la RAV4 blanca de Madre)
  ctx.fillStyle = "#475569";
  ctx.fillRect(0, 165, canvas.width, 75);
  drawWhiteRav4(710, 162, 0.95);

  // Calle con tapón de vehículos
  ctx.fillStyle = "#1f242e";
  ctx.fillRect(0, 240, canvas.width, 135);
  ctx.strokeStyle = "#facc15";
  ctx.setLineDash([24, 18]);
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(0, 308);
  ctx.lineTo(canvas.width, 308);
  ctx.stroke();
  ctx.setLineDash([]);

  // Paso peatonal
  ctx.fillStyle = "rgba(255,255,255,0.22)";
  for (let y = 248; y < 368; y += 22) {
    ctx.fillRect(755, y, 64, 11);
  }

  // Carros del tapón cada 2s
  cars.forEach((c) => {
    ctx.fillStyle = c.color;
    ctx.beginPath();
    ctx.roundRect(c.x, c.y, c.w, c.h, 8);
    ctx.fill();
    ctx.fillStyle = "rgba(255,255,255,0.26)";
    ctx.fillRect(c.x + 14, c.y + 6, c.w - 28, 10);
    ctx.fillStyle = "#fef08a";
    ctx.fillRect(c.x + c.w - 5, c.y + 7, 5, 7);
    ctx.fillStyle = "#f87171";
    ctx.fillRect(c.x, c.y + 7, 5, 7);
  });

  // Acera inferior (punto de partida)
  ctx.fillStyle = "#3f4656";
  ctx.fillRect(0, 375, canvas.width, canvas.height - 375);
}

function drawRav4InteriorScene() {
  // Paisaje de carretera pasando por la ventana de la RAV4
  const sky = ctx.createLinearGradient(0, 0, 0, 270);
  sky.addColorStop(0, "#1d3557");
  sky.addColorStop(1, "#457b9d");
  ctx.fillStyle = sky;
  ctx.fillRect(0, 0, canvas.width, 270);

  // Montañas / palmas en movimiento
  const shift = (Date.now() * 0.08) % 320;
  ctx.fillStyle = "#2d6a4f";
  for (let x = -320; x < canvas.width + 320; x += 320) {
    ctx.beginPath();
    ctx.arc(x - shift + 160, 270, 140, Math.PI, 0);
    ctx.fill();
  }

  // Marco interior de la Toyota RAV4 blanca
  ctx.fillStyle = "#e2e8f0";
  ctx.fillRect(0, 0, canvas.width, 36);
  ctx.fillRect(0, 0, 44, canvas.height);
  ctx.fillRect(canvas.width - 44, 0, 44, canvas.height);
  ctx.fillRect(465, 0, 26, 270);

  // Asientos interiores
  ctx.fillStyle = "#1e293b";
  ctx.fillRect(0, 270, canvas.width, canvas.height - 270);
  ctx.fillStyle = "#334155";
  ctx.beginPath();
  ctx.roundRect(270, 285, 140, 145, 20);
  ctx.roundRect(490, 285, 150, 145, 20);
  ctx.fill();
}

function drawParadorScene() {
  // Cielo de carretera
  ctx.fillStyle = "#2b3a55";
  ctx.fillRect(0, 0, canvas.width, 310);

  // Estructura del Parador
  ctx.fillStyle = "#7c2d12";
  ctx.fillRect(180, 95, 580, 42);
  ctx.fillStyle = "#fef3c7";
  ctx.fillRect(210, 137, 520, 185);
  ctx.fillStyle = "#9a3412";
  ctx.font = "800 20px system-ui, sans-serif";
  ctx.textAlign = "center";
  ctx.fillText("PARADOR · COMIDA EN RUTA", 470, 123);

  // RAV4 blanca estacionada afuera
  drawWhiteRav4(30, 265, 0.85);

  // Suelo y mesa con platos
  ctx.fillStyle = "#3f3835";
  ctx.fillRect(0, 322, canvas.width, canvas.height - 322);

  ctx.fillStyle = "#92400e";
  ctx.fillRect(435, 385, 120, 14);
  ctx.fillRect(488, 399, 14, 42);
  // Platos
  ctx.fillStyle = "#ffffff";
  ctx.beginPath();
  ctx.ellipse(465, 382, 14, 5, 0, 0, Math.PI * 2);
  ctx.ellipse(525, 382, 14, 5, 0, 0, Math.PI * 2);
  ctx.fill();
}

function drawSteysyArrivalScene() {
  ctx.fillStyle = "#261c2c";
  ctx.fillRect(0, 0, canvas.width, 320);

  // Casa de Steysy en Higüey
  ctx.fillStyle = "#475569";
  ctx.fillRect(470, 125, 340, 205);
  ctx.fillStyle = "#1e293b";
  ctx.beginPath();
  ctx.moveTo(450, 125);
  ctx.lineTo(640, 68);
  ctx.lineTo(830, 125);
  ctx.closePath();
  ctx.fill();

  ctx.fillStyle = "#fde68a";
  ctx.font = "700 13px system-ui, sans-serif";
  ctx.textAlign = "center";
  ctx.fillText("Casa de Steysy · Higüey", 640, 152);

  // RAV4 blanca estacionada
  drawWhiteRav4(45, 270, 0.9);

  // Suelo y todas las maletas descargadas
  ctx.fillStyle = "#333842";
  ctx.fillRect(0, 330, canvas.width, canvas.height - 330);
  drawLuggageSet(585, 430, true);
}

function drawHigueyCamryScene() {
  const sky = ctx.createLinearGradient(0, 0, 0, 280);
  sky.addColorStop(0, "#2b1d2e");
  sky.addColorStop(1, "#5c3842");
  ctx.fillStyle = sky;
  ctx.fillRect(0, 0, canvas.width, 280);

  ctx.fillStyle = "#33292a";
  ctx.fillRect(110, 140, 260, 190);
  ctx.fillStyle = "#7c2d12";
  ctx.beginPath();
  ctx.moveTo(95, 140);
  ctx.lineTo(240, 82);
  ctx.lineTo(385, 140);
  ctx.closePath();
  ctx.fill();

  // Camry 2010
  ctx.fillStyle = "#94a3b8";
  ctx.beginPath();
  ctx.roundRect(680, 282, 195, 54, 14);
  ctx.fill();
  ctx.fillStyle = "#cbd5e1";
  ctx.beginPath();
  ctx.roundRect(712, 260, 125, 28, 10);
  ctx.fill();
  ctx.fillStyle = "#0f172a";
  ctx.beginPath();
  ctx.arc(722, 338, 17, 0, Math.PI * 2);
  ctx.arc(834, 338, 17, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = "#f8fafc";
  ctx.font = "700 12px system-ui, sans-serif";
  ctx.textAlign = "center";
  ctx.fillText("Camry 2010", 778, 312);

  ctx.fillStyle = "#3a3234";
  ctx.fillRect(0, 330, canvas.width, canvas.height - 330);
}

function drawPerson(person, label, isHighlighted, canTalk, carryingSuitcase = false) {
  if (person.isVehicle) {
    if (isHighlighted) {
      ctx.strokeStyle = "#facc15";
      ctx.lineWidth = 3;
      ctx.strokeRect(person.x - 75, person.y - 42, 185, 78);
    }
    return;
  }

  const { x, y, skin, hair, shirt, hasBackpack } = person;

  // Sombra
  ctx.fillStyle = "rgba(0,0,0,0.36)";
  ctx.beginPath();
  ctx.ellipse(x, y + 42, 23, 7, 0, 0, Math.PI * 2);
  ctx.fill();

  // Mochila puesta en la espalda (Nammigris)
  if (hasBackpack) {
    ctx.fillStyle = "#be185d";
    ctx.beginPath();
    ctx.roundRect(x + 11, y - 2, 12, 28, 5);
    ctx.fill();
  }

  // Cuerpo
  ctx.fillStyle = shirt;
  ctx.beginPath();
  ctx.roundRect(x - 16, y - 4, 32, 44, 9);
  ctx.fill();

  // Cabeza
  ctx.fillStyle = skin;
  ctx.beginPath();
  ctx.arc(x, y - 20, 16, 0, Math.PI * 2);
  ctx.fill();

  // Cabello
  ctx.fillStyle = hair;
  ctx.beginPath();
  ctx.arc(x, y - 24, 16, Math.PI, 0);
  ctx.fill();

  // Si Darlyng lleva la maleta grande rosa/blanca
  if (carryingSuitcase) {
    ctx.fillStyle = "#f472b6";
    ctx.fillRect(x + 20, y + 6, 20, 17);
    ctx.fillStyle = "#f8fafc";
    ctx.fillRect(x + 20, y + 23, 20, 18);
  }

  if (isHighlighted) {
    ctx.strokeStyle = "#facc15";
    ctx.lineWidth = 2.5;
    ctx.strokeRect(x - 24, y - 44, 48, 92);
  }

  ctx.fillStyle = "#ffffff";
  ctx.font = "700 13px system-ui, sans-serif";
  ctx.textAlign = "center";
  const badge = canTalk ? "" : " · (No habla)";
  ctx.fillText(`${label}${badge}`, x, y - 50);
}

/* ================= BUCLE PRINCIPAL ================= */
function updateWorld() {
  if (gameScreen.classList.contains("hidden")) return;
  if (!photoModal.classList.contains("hidden") || !tttModal.classList.contains("hidden")) return;

  const scene = scenes[currentSceneIdx];

  if (moveKeys.left) player.x -= player.speed;
  if (moveKeys.right) player.x += player.speed;
  if (moveKeys.up) player.y -= player.speed * 0.78;
  if (moveKeys.down) player.y += player.speed * 0.78;

  player.x = Math.max(38, Math.min(canvas.width - 38, player.x));

  if (scene.type === "crossing") {
    // Permite subir cruzando toda la calle hasta la acera de la RAV4 blanca
    player.y = Math.max(195, Math.min(canvas.height - 45, player.y));
  } else {
    player.y = Math.max(365, Math.min(canvas.height - 52, player.y));
  }

  // Tráfico y colisión en el minijuego de cruzar la calle
  for (let i = cars.length - 1; i >= 0; i--) {
    const car = cars[i];
    const blockedAhead = cars.some(
      (other) => other !== car && other.x > car.x && other.x - car.x < car.w + 22
    );
    if (!blockedAhead) {
      car.x += car.speed;
    }

    if (scene.type === "crossing") {
      const hitX = player.x + 14 > car.x && player.x - 14 < car.x + car.w;
      const hitY = player.y + 34 > car.y && player.y - 10 < car.y + car.h;
      if (hitX && hitY) {
        // Vuelve a la acera inferior si un carro lo toca
        player.x = 220;
        player.y = 445;
      }
    }

    if (car.x > canvas.width + 130) {
      cars.splice(i, 1);
    }
  }

  // Pistas de cercanía
  const near = findNearestNpc();
  if (near) {
    nearbyHint.classList.remove("hidden");
    nearbyHint.textContent =
      lang === "es"
        ? `[E] Interactuar con ${near.name.es}`
        : `[E] Interact with ${near.name.en}`;
  } else if ((scene.type === "building" || scene.type === "parador") && player.x > 820) {
    nearbyHint.classList.remove("hidden");
    nearbyHint.textContent =
      lang === "es" ? "[E] Avanzar al siguiente tramo →" : "[E] Continue to next part →";
  } else {
    nearbyHint.classList.add("hidden");
  }
}

function renderWorld() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  const scene = scenes[currentSceneIdx];

  if (scene.type === "building") drawBuildingInterior();
  else if (scene.type === "crossing") drawCrossingStreetScene();
  else if (scene.type === "car-interior") drawRav4InteriorScene();
  else if (scene.type === "parador") drawParadorScene();
  else if (scene.type === "steysy-arrival") drawSteysyArrivalScene();
  else drawHigueyCamryScene();

  const near = findNearestNpc();
  scene.npcs.forEach((npc) => {
    drawPerson(npc, npc.name[lang], near && near.id === npc.id, npc.wantsToTalk, false);
  });

  // En el cruce de calle Nammigris camina justo al lado de Darlyng
  if (scene.type === "crossing") {
    drawPerson(
      {
        x: player.x - 34,
        y: player.y + 4,
        skin: "#ffe2ce",
        hair: "#e5be53",
        shirt: "#24324d",
        hasBackpack: true
      },
      "Nammigris",
      false,
      true,
      false
    );
  }

  const showSuitcaseInHand =
    storyFlags.carryingSuitcase && (scene.type === "building" || scene.type === "crossing");
  drawPerson(player, "Darlyng", false, true, showSuitcaseInHand);
}

function gameLoop() {
  updateWorld();
  renderWorld();
  requestAnimationFrame(gameLoop);
}

/* ================= EVENTOS ================= */
btnEs.addEventListener("click", () => {
  lang = "es";
  applyLanguage();
});

btnEn.addEventListener("click", () => {
  lang = "en";
  applyLanguage();
});

btnGameLang.addEventListener("click", () => {
  lang = lang === "es" ? "en" : "es";
  applyLanguage();
});

btnStartMain.addEventListener("click", () => enterGame(0));
btnStartSide.addEventListener("click", () => enterGame(5));
btnBackMenu.addEventListener("click", returnToMenu);

btnSwitchScene.addEventListener("click", () => {
  enterGame((currentSceneIdx + 1) % scenes.length);
});

btnInteract.addEventListener("click", triggerInteract);
btnNextLine.addEventListener("click", triggerInteract);
btnCloseDlg.addEventListener("click", closeDialogue);

btnActionExtra.addEventListener("click", () => {
  if (!activeDialogueNpc) return;
  if (activeDialogueNpc.id === "nammi-building") {
    closeDialogue();
    cameraFlash.classList.remove("hidden");
    setTimeout(() => cameraFlash.classList.add("hidden"), 180);
    photoModal.classList.remove("hidden");
  } else if (activeDialogueNpc.id === "nammi-car") {
    openTttModal();
  } else if (activeDialogueNpc.id === "steysy-door" || activeDialogueNpc.id === "nammi-steysy") {
    enterGame(5);
  }
});

btnClosePhoto.addEventListener("click", () => {
  storyFlags.photoTaken = true;
  storyFlags.carryingSuitcase = true;
  photoModal.classList.add("hidden");
});

btnCloseTtt.addEventListener("click", () => tttModal.classList.add("hidden"));
btnTttReset.addEventListener("click", resetTttGame);
btnTttDriveOn.addEventListener("click", () => {
  tttModal.classList.add("hidden");
  enterGame(3); // Llega al Parador
});

window.addEventListener("keydown", (e) => {
  if (gameScreen.classList.contains("hidden")) return;
  const k = e.key.toLowerCase();
  if (e.key === "ArrowUp" || k === "w") moveKeys.up = true;
  if (e.key === "ArrowDown" || k === "s") moveKeys.down = true;
  if (e.key === "ArrowLeft" || k === "a") moveKeys.left = true;
  if (e.key === "ArrowRight" || k === "d") moveKeys.right = true;
  if (k === "e" || e.key === "Enter") {
    e.preventDefault();
    triggerInteract();
  }
});

window.addEventListener("keyup", (e) => {
  const k = e.key.toLowerCase();
  if (e.key === "ArrowUp" || k === "w") moveKeys.up = false;
  if (e.key === "ArrowDown" || k === "s") moveKeys.down = false;
  if (e.key === "ArrowLeft" || k === "a") moveKeys.left = false;
  if (e.key === "ArrowRight" || k === "d") moveKeys.right = false;
});

document.querySelectorAll(".dpad-btn").forEach((btn) => {
  const dir = btn.dataset.dir;
  const onPress = (e) => {
    e.preventDefault();
    moveKeys[dir] = true;
    btn.classList.add("active");
  };
  const onRelease = (e) => {
    e.preventDefault();
    moveKeys[dir] = false;
    btn.classList.remove("active");
  };
  btn.addEventListener("pointerdown", onPress);
  btn.addEventListener("pointerup", onRelease);
  btn.addEventListener("pointerleave", onRelease);
  btn.addEventListener("pointercancel", onRelease);
});

applyLanguage();
gameLoop();