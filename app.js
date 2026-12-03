/* ================= ESTADO GLOBAL ================= */
let lang = "es";
let currentSceneIdx = 0;
let activeDialogueNpc = null;
let activeDialogueStep = 0;

// Progreso de la historia principal
const storyFlags = {
  photoTaken: false,
  carryingSuitcase: false
};

/* ================= TEXTOS DE INTERFAZ ================= */
const uiStrings = {
  es: {
    date: "7 DE SEPTIEMBRE – 25 DE NOVIEMBRE, 2026",
    title: "Nuestra Historia",
    desc: "Desde el encuentro en el edificio en Santo Domingo, cruzando la calle, jugando 0 Mata 0 en la RAV4 blanca, el parador y la llegada a casa de Steysy.",
    startMain: "Iniciar Nuestra Historia",
    startSide: "Historias Aparte / Días Randoms",
    backMenu: "← Menú",
    switchScene: "Siguiente escena →",
    interact: "Interactuar",
    continueBtn: "Continuar",
    closeBtn: "Cerrar",
    takePhotoBtn: "📸 Foto con la empleada",
    openPhoneBtn: "📱 Jugar 0 Mata 0",
    tip: "WASD / Flechas para moverte · E para interactuar",
    noOneNear: "Camina cerca de alguien o de la salida a la derecha para interactuar."
  },
  en: {
    date: "SEPTEMBER 7 – NOVEMBER 25, 2026",
    title: "Our Story",
    desc: "From meeting inside the building in Santo Domingo, crossing the street, playing Tic-Tac-Toe in the white RAV4, the parador, and arriving at Steysy's house.",
    startMain: "Start Our Story",
    startSide: "Side Stories / Random Days",
    backMenu: "← Menu",
    switchScene: "Next scene →",
    interact: "Interact",
    continueBtn: "Continue",
    closeBtn: "Close",
    takePhotoBtn: "📸 Photo with employee",
    openPhoneBtn: "📱 Play Tic-Tac-Toe",
    tip: "WASD / Arrows to move · E to interact",
    noOneNear: "Walk closer to someone or the right exit to interact."
  }
};

/* ================= ESCENAS (CRONOLOGÍA PRINCIPAL + HISTORIAS APARTE) ================= */
const scenes = [
  {
    id: "afs-building",
    title: {
      es: "1. Santo Domingo · Edificio AFS (Tú, Madre, Padre, Iri y Namegris)",
      en: "1. Santo Domingo · AFS Building (You, Mom, Dad, Iri & Namegris)"
    },
    type: "building",
    hasTraffic: false,
    npcs: [
      {
        id: "nammi-building",
        name: { es: "Namegris", en: "Namegris" },
        x: 615,
        y: 392,
        skin: "#ffe2ce",
        hair: "#e5be53",
        shirt: "#24324d",
        hasBlackBackpack: true,
        wantsToTalk: true,
        moodLabel: {
          es: "No dice ni una sola palabra al llegar",
          en: "Doesn't say a single word upon arrival"
        },
        dialogue: {
          es: [
            "En ese momento viste a la chica más linda del mundo, con su mochila negra puesta, su maleta grande rosa arriba y blanca abajo, y su maleta pequeña negra.",
            "(Namegris no dice ni una sola palabra; está ahí tranquila mientras todos los acompañan. Tómense la foto con una empleada de allá y lleva su maleta hacia la salida)."
          ],
          en: [
            "In that moment you saw the prettiest girl in the world, wearing her black backpack, with her large pink-top & white-bottom suitcase and her small black suitcase.",
            "(Namegris doesn't say a single word; she stays calm while everyone is there. Take the photo with an employee there and carry her suitcase toward the exit)."
          ]
        }
      },
      {
        id: "mom-building",
        name: { es: "Madre", en: "Mom" },
        x: 455,
        y: 395,
        skin: "#c98b5b",
        hair: "#5c3822",
        shirt: "#253149",
        wantsToTalk: true,
        moodLabel: { es: "Presente desde el inicio", en: "Present from the start" },
        dialogue: {
          es: [
            "Aquí estamos todos juntos: tú, tu padre, Iri y yo. Vamos a tomarnos la foto y luego cruzamos hacia la RAV4 blanca."
          ],
          en: [
            "We're all here together: you, your dad, Iri, and me. Let's take the photo and then cross toward the white RAV4."
          ]
        }
      },
      {
        id: "dad-building",
        name: { es: "Padre", en: "Dad" },
        x: 745,
        y: 395,
        skin: "#c98b5b",
        hair: "#171413",
        shirt: "#1f2937",
        wantsToTalk: true,
        moodLabel: { es: "Presente desde el inicio", en: "Present from the start" },
        dialogue: {
          es: [
            "Estoy aquí con ustedes. Cuando salgamos, cruzamos con cuidado hacia la RAV4 blanca."
          ],
          en: [
            "I'm right here with you all. When we head out, we'll cross carefully toward the white RAV4."
          ]
        }
      },
      {
        id: "iri-building",
        name: { es: "Iri", en: "Iri" },
        x: 325,
        y: 395,
        skin: "#c98b5b",
        hair: "#231914",
        shirt: "#2b3a55",
        wantsToTalk: true,
        moodLabel: { es: "Presente desde el inicio", en: "Present from the start" },
        dialogue: {
          es: [
            "¡Qué momento! Aquí estamos todos juntos desde el primer instante."
          ],
          en: [
            "What a moment! Here we are all together from the very first instant."
          ]
        }
      }
    ]
  },
  {
    id: "cross-street",
    title: {
      es: "2. Cruzando la calle con Padre y Madre hacia la RAV4 blanca",
      en: "2. Crossing with Dad & Mom toward the White RAV4"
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
        moodLabel: { es: "Esperándolos al otro lado", en: "Waiting across the street" },
        dialogue: {
          es: [
            "Cruzaron la calle junto con tu padre y tu madre. Suban a la RAV4 blanca para seguir el camino."
          ],
          en: [
            "You crossed the street together with your dad and mom. Get into the white RAV4 to continue the trip."
          ]
        }
      }
    ]
  },
  {
    id: "inside-rav4",
    title: {
      es: "3. Dentro de la RAV4 blanca · 0 Mata 0 en el teléfono",
      en: "3. Inside the White RAV4 · Tic-Tac-Toe on the Phone"
    },
    type: "car-interior",
    hasTraffic: false,
    npcs: [
      {
        id: "nammi-car",
        name: { es: "Namegris", en: "Namegris" },
        x: 560,
        y: 375,
        skin: "#ffe2ce",
        hair: "#e5be53",
        shirt: "#24324d",
        hasBlackBackpack: true,
        wantsToTalk: true,
        moodLabel: { es: "En el viaje dentro de la RAV4", en: "On the ride inside the RAV4" },
        dialogue: {
          es: [
            "Dentro de la RAV4 blanca juegan en tu teléfono 0 Mata 0 mientras avanzan hacia el parador."
          ],
          en: [
            "Inside the white RAV4 you play Tic-Tac-Toe on your phone while heading toward the parador."
          ]
        }
      }
    ]
  },
  {
    id: "parador",
    title: {
      es: "4. El Parador · Al final Iri no habla nada",
      en: "4. The Parador · In the End Iri Doesn't Speak"
    },
    type: "parador",
    hasTraffic: false,
    npcs: [
      {
        id: "nammi-parador",
        name: { es: "Namegris", en: "Namegris" },
        x: 565,
        y: 388,
        skin: "#ffe2ce",
        hair: "#e5be53",
        shirt: "#24324d",
        hasBlackBackpack: true,
        wantsToTalk: true,
        moodLabel: { es: "En el parador", en: "At the parador" },
        dialogue: {
          es: [
            "Llegamos al parador a comer y descansar un rato antes de seguir hasta la casa de Steysy."
          ],
          en: [
            "We arrived at the parador to eat and rest a bit before heading to Steysy's house."
          ]
        }
      },
      {
        id: "iri-parador",
        name: { es: "Iri", en: "Iri" },
        x: 365,
        y: 390,
        skin: "#c98b5b",
        hair: "#231914",
        shirt: "#2b3a55",
        wantsToTalk: false,
        moodLabel: { es: "No habla nada en este punto", en: "Doesn't speak at all at this point" },
        refusal: {
          es: "Al final en este punto Iri no habla nada.",
          en: "In the end at this point Iri doesn't speak at all."
        },
        dialogue: { es: [""], en: [""] }
      }
    ]
  },
  {
    id: "steysy-house",
    title: {
      es: "5. Final del día · Casa de Steysy (Reciben Steysy, Esterling y Brailing)",
      en: "5. End of the Day · Steysy's House (Steysy, Esterling & Brailing Welcome)"
    },
    type: "steysy-arrival",
    hasTraffic: false,
    npcs: [
      {
        id: "steysy-welcome",
        name: { es: "Steysy", en: "Steysy" },
        x: 545,
        y: 392,
        skin: "#d49e76",
        hair: "#2c1f18",
        shirt: "#3b2336",
        wantsToTalk: true,
        moodLabel: { es: "Recibiendo en casa · Fin del día", en: "Welcoming at home · End of day" },
        dialogue: {
          es: [
            "¡Llegaron! Aquí los recibimos Steysy, Esterling y Brailing en la casa. Así termina este día tan especial de nuestra historia."
          ],
          en: [
            "You made it! Steysy, Esterling, and Brailing are welcoming you here at the house. That wraps up this special day of our story."
          ]
        }
      },
      {
        id: "esterling-welcome",
        name: { es: "Esterling", en: "Esterling" },
        x: 645,
        y: 392,
        skin: "#6e442b",
        hair: "#1c1918",
        shirt: "#1e222b",
        wantsToTalk: true,
        moodLabel: { es: "Recibiendo en casa", en: "Welcoming at home" },
        dialogue: {
          es: [
            "Todo bien por aquí, los recibimos en casa de Steysy."
          ],
          en: [
            "All good over here, welcoming you all at Steysy's house."
          ]
        }
      },
      {
        id: "brailing-welcome",
        name: { es: "Brailing", en: "Brailing" },
        x: 745,
        y: 392,
        skin: "#b87a52",
        hair: "#18181b",
        shirt: "#283645",
        wantsToTalk: true,
        moodLabel: { es: "Recibiendo en casa", en: "Welcoming at home" },
        dialogue: {
          es: [
            "¡Bienvenidos! Aquí estamos recibiendo a Namegris y a todos en casa de Steysy."
          ],
          en: [
            "Welcome! Here we are welcoming Namegris and everyone at Steysy's house."
          ]
        }
      }
    ]
  },
  {
    id: "side-randoms",
    title: {
      es: "Historias Aparte / Días Randoms",
      en: "Side Stories / Random Days"
    },
    type: "random-day",
    hasTraffic: false,
    npcs: [
      {
        id: "nammi-random",
        name: { es: "Namegris", en: "Namegris" },
        x: 520,
        y: 392,
        skin: "#ffe2ce",
        hair: "#e5be53",
        shirt: "#24324d",
        hasBlackBackpack: true,
        wantsToTalk: true,
        moodLabel: { es: "Historias aparte", en: "Side stories" },
        dialogue: {
          es: [
            "Espacio reservado para historias fuera de la cronología principal (como el cumpleaños en la villa de la familia de Kiko cuando digas la fecha y los detalles)."
          ],
          en: [
            "Space reserved for stories outside the main timeline (like the birthday at Kiko's family villa once you share the date and details)."
          ]
        }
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

/* ================= JUGADOR Y CONTROLES ================= */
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
    lang === "es" ? "Tu turno (X) contra Namegris (O)" : "Your turn (X) vs Namegris (O)";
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
    if (result === "X") {
      tttStatusEl.textContent = lang === "es" ? "¡Ganaste esta ronda! 🎉" : "You won this round! 🎉";
    } else if (result === "O") {
      tttStatusEl.textContent = lang === "es" ? "¡Namegris ganó esta vez! 😄" : "Namegris won this time! 😄";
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
      ? "La tomó una empleada de allá: tú a la izquierda del todo, a tu lado, tu madre al lado de Namegris, y tu padre al otro lado, con sus maletas y su mochila negra."
      : "Taken by an employee there: you on the far left, beside you, your mom beside Namegris, and your dad on the other side, with her suitcases and black backpack.";
  btnClosePhoto.textContent =
    lang === "es" ? "Guardar foto y tomar maleta" : "Save photo & take suitcase";

  document.getElementById("ttt-title").textContent =
    lang === "es" ? "Teléfono · 0 Mata 0" : "Phone · Tic-Tac-Toe";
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

  if (activeDialogueNpc.id === "nammi-building") {
    btnActionExtra.classList.remove("hidden");
    btnActionExtra.textContent = t.takePhotoBtn;
  } else if (activeDialogueNpc.id === "nammi-car") {
    btnActionExtra.classList.remove("hidden");
    btnActionExtra.textContent = t.openPhoneBtn;
  }

  btnNextLine.textContent = activeDialogueStep < lines.length - 1 ? t.continueBtn : t.closeBtn;
}

function triggerInteract() {
  const scene = scenes[currentSceneIdx];

  // Avanzar del edificio a cruzar la calle
  if (scene.type === "building" && player.x > 840 && dialogueCard.classList.contains("hidden")) {
    storyFlags.carryingSuitcase = true;
    enterGame(1);
    return;
  }

  // Avanzar del parador hacia la llegada a casa de Steysy
  if (scene.type === "parador" && player.x > 840 && dialogueCard.classList.contains("hidden")) {
    enterGame(4);
    return;
  }

  if (!dialogueCard.classList.contains("hidden")) {
    if (activeDialogueNpc && activeDialogueNpc.id === "rav4-target") {
      enterGame(2);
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

    ctx.strokeStyle = "#94a3b8";
    ctx.lineWidth = 2;
    ctx.strokeRect(x + 8, y - 54, 10, 10);
  }

  // Maleta pequeña negra
  const blackX = includeBig ? x + 31 : x;
  ctx.fillStyle = "#0f172a";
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

  ctx.fillStyle = "rgba(0,0,0,0.35)";
  ctx.beginPath();
  ctx.ellipse(90, 62, 88, 10, 0, 0, Math.PI * 2);
  ctx.fill();

  ctx.fillStyle = "#f8fafc";
  ctx.beginPath();
  ctx.roundRect(0, 16, 180, 40, 12);
  ctx.fill();

  ctx.fillStyle = "#e2e8f0";
  ctx.beginPath();
  ctx.roundRect(22, -4, 126, 26, 10);
  ctx.fill();

  ctx.fillStyle = "#1e293b";
  ctx.fillRect(32, 1, 46, 16);
  ctx.fillRect(84, 1, 52, 16);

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
  ctx.fillStyle = "#1e2638";
  ctx.fillRect(0, 0, canvas.width, 355);

  ctx.fillStyle = "#294166";
  ctx.fillRect(70, 45, 580, 210);
  ctx.fillStyle = "#162033";
  ctx.fillRect(105, 85, 75, 170);
  ctx.fillRect(210, 62, 95, 193);
  ctx.fillRect(335, 95, 80, 160);
  ctx.fillRect(445, 70, 110, 185);

  ctx.strokeStyle = "#475569";
  ctx.lineWidth = 6;
  ctx.strokeRect(70, 45, 580, 210);
  ctx.beginPath();
  ctx.moveTo(260, 45);
  ctx.lineTo(260, 255);
  ctx.moveTo(455, 45);
  ctx.lineTo(455, 255);
  ctx.stroke();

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

  ctx.fillStyle = "#334155";
  ctx.fillRect(855, 165, 85, 190);
  ctx.fillStyle = "#fde68a";
  ctx.font = "700 12px system-ui, sans-serif";
  ctx.fillText(lang === "es" ? "SALIDA →" : "EXIT →", 897, 154);

  ctx.fillStyle = "#2d3548";
  ctx.fillRect(0, 355, canvas.width, canvas.height - 355);

  drawLuggageSet(645, 430, !storyFlags.carryingSuitcase);
}

function drawCrossingStreetScene() {
  ctx.fillStyle = "#182338";
  ctx.fillRect(0, 0, canvas.width, 165);
  ctx.fillStyle = "#22314d";
  ctx.fillRect(40, 25, 120, 140);
  ctx.fillRect(190, 10, 140, 155);
  ctx.fillRect(360, 30, 130, 135);
  ctx.fillRect(520, 15, 150, 150);

  ctx.fillStyle = "#475569";
  ctx.fillRect(0, 165, canvas.width, 75);
  drawWhiteRav4(710, 162, 0.95);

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

  ctx.fillStyle = "rgba(255,255,255,0.22)";
  for (let y = 248; y < 368; y += 22) {
    ctx.fillRect(755, y, 64, 11);
  }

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

  ctx.fillStyle = "#3f4656";
  ctx.fillRect(0, 375, canvas.width, canvas.height - 375);
}

function drawRav4InteriorScene() {
  const sky = ctx.createLinearGradient(0, 0, 0, 270);
  sky.addColorStop(0, "#1d3557");
  sky.addColorStop(1, "#457b9d");
  ctx.fillStyle = sky;
  ctx.fillRect(0, 0, canvas.width, 270);

  const shift = (Date.now() * 0.08) % 320;
  ctx.fillStyle = "#2d6a4f";
  for (let x = -320; x < canvas.width + 320; x += 320) {
    ctx.beginPath();
    ctx.arc(x - shift + 160, 270, 140, Math.PI, 0);
    ctx.fill();
  }

  ctx.fillStyle = "#e2e8f0";
  ctx.fillRect(0, 0, canvas.width, 36);
  ctx.fillRect(0, 0, 44, canvas.height);
  ctx.fillRect(canvas.width - 44, 0, 44, canvas.height);
  ctx.fillRect(465, 0, 26, 270);

  ctx.fillStyle = "#1e293b";
  ctx.fillRect(0, 270, canvas.width, canvas.height - 270);
  ctx.fillStyle = "#334155";
  ctx.beginPath();
  ctx.roundRect(270, 285, 140, 145, 20);
  ctx.roundRect(490, 285, 150, 145, 20);
  ctx.fill();
}

function drawParadorScene() {
  ctx.fillStyle = "#2b3a55";
  ctx.fillRect(0, 0, canvas.width, 310);

  ctx.fillStyle = "#7c2d12";
  ctx.fillRect(180, 95, 580, 42);
  ctx.fillStyle = "#fef3c7";
  ctx.fillRect(210, 137, 520, 185);
  ctx.fillStyle = "#9a3412";
  ctx.font = "800 20px system-ui, sans-serif";
  ctx.textAlign = "center";
  ctx.fillText("PARADOR", 470, 123);

  drawWhiteRav4(30, 265, 0.85);

  ctx.fillStyle = "#3f3835";
  ctx.fillRect(0, 322, canvas.width, canvas.height - 322);

  ctx.fillStyle = "#92400e";
  ctx.fillRect(435, 385, 120, 14);
  ctx.fillRect(488, 399, 14, 42);
  ctx.fillStyle = "#ffffff";
  ctx.beginPath();
  ctx.ellipse(465, 382, 14, 5, 0, 0, Math.PI * 2);
  ctx.ellipse(525, 382, 14, 5, 0, 0, Math.PI * 2);
  ctx.fill();
}

function drawSteysyArrivalScene() {
  ctx.fillStyle = "#201a2c";
  ctx.fillRect(0, 0, canvas.width, 320);

  // Casa de Steysy
  ctx.fillStyle = "#475569";
  ctx.fillRect(485, 125, 340, 205);
  ctx.fillStyle = "#1e293b";
  ctx.beginPath();
  ctx.moveTo(465, 125);
  ctx.lineTo(655, 68);
  ctx.lineTo(845, 125);
  ctx.closePath();
  ctx.fill();

  ctx.fillStyle = "#fde68a";
  ctx.font = "700 13px system-ui, sans-serif";
  ctx.textAlign = "center";
  ctx.fillText(lang === "es" ? "Casa de Steysy · Fin del día" : "Steysy's House · End of Day", 655, 152);

  drawWhiteRav4(45, 270, 0.9);

  ctx.fillStyle = "#333842";
  ctx.fillRect(0, 330, canvas.width, canvas.height - 330);
  drawLuggageSet(420, 430, true);
}

function drawRandomDayScene() {
  const sky = ctx.createLinearGradient(0, 0, 0, 320);
  sky.addColorStop(0, "#182236");
  sky.addColorStop(1, "#334155");
  ctx.fillStyle = sky;
  ctx.fillRect(0, 0, canvas.width, 320);

  ctx.fillStyle = "#3f4656";
  ctx.fillRect(0, 320, canvas.width, canvas.height - 320);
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

  const { x, y, skin, hair, shirt, hasBlackBackpack } = person;

  ctx.fillStyle = "rgba(0,0,0,0.36)";
  ctx.beginPath();
  ctx.ellipse(x, y + 42, 23, 7, 0, 0, Math.PI * 2);
  ctx.fill();

  // Mochila NEGRA en la espalda de Namegris
  if (hasBlackBackpack) {
    ctx.fillStyle = "#090d16";
    ctx.beginPath();
    ctx.roundRect(x + 11, y - 2, 12, 28, 5);
    ctx.fill();
  }

  ctx.fillStyle = shirt;
  ctx.beginPath();
  ctx.roundRect(x - 16, y - 4, 32, 44, 9);
  ctx.fill();

  ctx.fillStyle = skin;
  ctx.beginPath();
  ctx.arc(x, y - 20, 16, 0, Math.PI * 2);
  ctx.fill();

  ctx.fillStyle = hair;
  ctx.beginPath();
  ctx.arc(x, y - 24, 16, Math.PI, 0);
  ctx.fill();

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
    player.y = Math.max(195, Math.min(canvas.height - 45, player.y));
  } else {
    player.y = Math.max(365, Math.min(canvas.height - 52, player.y));
  }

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
        player.x = 220;
        player.y = 445;
      }
    }

    if (car.x > canvas.width + 130) {
      cars.splice(i, 1);
    }
  }

  const near = findNearestNpc();
  if (near) {
    nearbyHint.classList.remove("hidden");
    nearbyHint.textContent =
      lang === "es"
        ? `[E] Interactuar con ${near.name.es}`
        : `[E] Interact with ${near.name.en}`;
  } else if (scene.type === "building" && player.x > 820) {
    nearbyHint.classList.remove("hidden");
    nearbyHint.textContent =
      lang === "es" ? "[E] Salir a cruzar la calle →" : "[E] Go out to cross the street →";
  } else if (scene.type === "parador" && player.x > 820) {
    nearbyHint.classList.remove("hidden");
    nearbyHint.textContent =
      lang === "es" ? "[E] Ir a casa de Steysy →" : "[E] Go to Steysy's house →";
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
  else drawRandomDayScene();

  const near = findNearestNpc();
  scene.npcs.forEach((npc) => {
    drawPerson(npc, npc.name[lang], near && near.id === npc.id, npc.wantsToTalk, false);
  });

  if (scene.type === "crossing") {
    drawPerson(
      {
        x: player.x - 36,
        y: player.y + 4,
        skin: "#c98b5b",
        hair: "#5c3822",
        shirt: "#253149"
      },
      lang === "es" ? "Madre" : "Mom",
      false,
      true,
      false
    );
    drawPerson(
      {
        x: player.x + 36,
        y: player.y + 4,
        skin: "#c98b5b",
        hair: "#171413",
        shirt: "#1f2937"
      },
      lang === "es" ? "Padre" : "Dad",
      false,
      true,
      false
    );
  }

  const showSuitcaseInHand =
    storyFlags.carryingSuitcase && (scene.type === "building" || scene.type === "crossing");
  drawPerson(player, lang === "es" ? "Tú" : "You", false, true, showSuitcaseInHand);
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
  enterGame(3);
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