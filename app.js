/* ================= ESTADO GLOBAL ================= */
let lang = "es";
let currentSceneIdx = 0;
let activeDialogueNpc = null;
let activeDialogueStep = 0;
let riverSplashTimer = 0;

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
    desc: "Desde el encuentro en el edificio en Santo Domingo, cruzando la calle, jugando 0 Mata 0 y 4 en Raya en la RAV4 blanca, el parador, la llegada a casa de Steysy y la salida al río y motores en familia.",
    startMain: "Iniciar Nuestra Historia",
    startSide: "Historias Aparte / Días Randoms",
    backMenu: "← Menú",
    switchScene: "Siguiente escena →",
    interact: "Interactuar",
    continueBtn: "Continuar",
    closeBtn: "Cerrar",
    takePhotoBtn: "📸 Foto con la empleada",
    openPhoneBtn: "📱 Jugar 0 Mata 0",
    openC4Btn: "🟡 Jugar 4 en Raya",
    swimRiverBtn: "💦 Nadar en el río",
    tip: "WASD / Flechas para moverte · E para interactuar",
    noOneNear: "Camina cerca de alguien, de los motores o de la salida para interactuar."
  },
  en: {
    date: "SEPTEMBER 7 – NOVEMBER 25, 2026",
    title: "Our Story",
    desc: "From meeting inside the building in Santo Domingo, crossing the street, playing Tic-Tac-Toe & Connect 4 in the white RAV4, the parador, arriving at Steysy's house, and the river & motorcycle family outing.",
    startMain: "Start Our Story",
    startSide: "Side Stories / Random Days",
    backMenu: "← Menu",
    switchScene: "Next scene →",
    interact: "Interact",
    continueBtn: "Continue",
    closeBtn: "Close",
    takePhotoBtn: "📸 Photo with employee",
    openPhoneBtn: "📱 Play Tic-Tac-Toe",
    openC4Btn: "🟡 Play Connect 4",
    swimRiverBtn: "💦 Swim in the river",
    tip: "WASD / Arrows to move · E to interact",
    noOneNear: "Walk closer to someone, the bikes, or the exit to interact."
  }
};

/* ================= ESCENAS (CRONOLOGÍA PRINCIPAL + HISTORIAS APARTE) ================= */
const scenes = [
  {
    id: "afs-building",
    title: {
      es: "1. Santo Domingo · Edificio AFS (Tú, Nammigris, Madre y Padre)",
      en: "1. Santo Domingo · AFS Building (You, Nammigris, Mom & Dad)"
    },
    type: "building",
    hasTraffic: false,
    npcs: [
      {
        id: "nammi-building",
        name: { es: "Nammigris", en: "Nammigris" },
        x: 615,
        y: 392,
        skin: "#ffe2ce",
        hair: "#e5be53",
        shirt: "#24324d",
        hasBlackBackpack: true,
        wantsToTalk: false,
        moodLabel: { es: "No habla", en: "Doesn't speak" },
        refusal: {
          es: "(Nammigris no habla; está ahí tranquila con su mochila negra y sus maletas. Tómense la foto con una empleada de allá y lleva su maleta hacia la salida).",
          en: "(Nammigris doesn't speak; she stays calm with her black backpack and suitcases. Take the photo with an employee there and carry her suitcase toward the exit)."
        },
        dialogue: { es: [""], en: [""] }
      },
      {
        id: "mom-building",
        name: { es: "Madre", en: "Mom" },
        x: 475,
        y: 395,
        skin: "#c98b5b",
        hair: "#5c3822",
        shirt: "#253149",
        wantsToTalk: true,
        moodLabel: { es: "Presente desde el inicio", en: "Present from the start" },
        dialogue: {
          es: ["Ya estamos aquí contigo y con tu padre para buscar a Nammigris. Vamos a tomarnos la foto y luego cruzamos todos hacia la RAV4 blanca."],
          en: ["We're right here with you and your dad to pick up Nammigris. Let's take the photo and then cross all together toward the white RAV4."]
        }
      },
      {
        id: "dad-building",
        name: { es: "Padre", en: "Dad" },
        x: 745,
        y: 395,
        skin: "#c98b5b",
        hair: "#2c2520",
        shirt: "#f8fafc",
        shirtOutline: "#cbd5e1",
        wantsToTalk: true,
        moodLabel: { es: "Polo blanco · Presente desde el inicio", en: "White polo · Present from the start" },
        dialogue: {
          es: ["Estoy aquí con ustedes. Cuando salgamos, cruzamos todos juntos con cuidado hacia la RAV4 blanca."],
          en: ["I'm right here with you all. When we head out, we'll all cross together carefully toward the white RAV4."]
        }
      }
    ]
  },
  {
    id: "cross-street",
    title: {
      es: "2. Cruzando todos juntos con Nammigris, Padre y Madre hacia la RAV4 blanca",
      en: "2. Crossing All Together with Nammigris, Dad & Mom toward the White RAV4"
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
          es: ["Cruzaron la calle todos juntos: tú, Nammigris, tu padre y tu madre. Suban a la RAV4 blanca para seguir el camino."],
          en: ["You all crossed the street together: you, Nammigris, your dad, and your mom. Get into the white RAV4 to continue the trip."]
        }
      }
    ]
  },
  {
    id: "inside-rav4",
    title: {
      es: "3. Dentro de la RAV4 blanca · 0 Mata 0 y 4 en Raya en el teléfono",
      en: "3. Inside the White RAV4 · Tic-Tac-Toe & Connect 4 on the Phone"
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
        hasBlackBackpack: true,
        wantsToTalk: false,
        moodLabel: { es: "No habla · En el viaje dentro de la RAV4", en: "Doesn't speak · On the ride inside the RAV4" },
        refusal: {
          es: "(Nammigris no habla; está tranquila en el viaje dentro de la RAV4 blanca mientras puedes jugar 0 Mata 0 o 4 en Raya en el teléfono).",
          en: "(Nammigris doesn't speak; she stays calm on the ride inside the white RAV4 while you can play Tic-Tac-Toe or Connect 4 on the phone)."
        },
        dialogue: { es: [""], en: [""] }
      }
    ]
  },
  {
    id: "parador",
    title: {
      es: "4. El Parador · Un gato molestando a Nammigris",
      en: "4. The Parador · A Cat Bothering Nammigris"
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
        hasBlackBackpack: true,
        wantsToTalk: false,
        moodLabel: { es: "No habla · Un gato la está molestando", en: "Doesn't speak · A cat is bothering her" },
        refusal: {
          es: "(Nammigris no habla; un gato del parador anda pegándosele y molestándola un rato mientras descansan).",
          en: "(Nammigris doesn't speak; a parador cat keeps crowding and bothering her for a bit while you rest)."
        },
        dialogue: { es: [""], en: [""] }
      },
      {
        id: "cat-parador",
        name: { es: "Gato del Parador", en: "Parador Cat" },
        x: 615,
        y: 422,
        isCat: true,
        paceMinX: 525,
        paceMaxX: 645,
        paceSpeed: 1.65,
        wantsToTalk: true,
        moodLabel: { es: "Molestando a Nammigris", en: "Bothering Nammigris" },
        dialogue: {
          es: ["¡Miau! El gato anda dando vueltas y molestando a Nammigris justo a su lado."],
          en: ["Meow! The cat is circling around and bothering Nammigris right beside her."]
        }
      },
      {
        id: "mom-parador",
        name: { es: "Madre", en: "Mom" },
        x: 345,
        y: 390,
        skin: "#c98b5b",
        hair: "#5c3822",
        shirt: "#253149",
        wantsToTalk: true,
        moodLabel: { es: "En el parador", en: "At the parador" },
        dialogue: {
          es: ["Comemos aquí tranquilos y luego seguimos directo hacia la casa de Steysy."],
          en: ["Let's eat here calmly and then head straight to Steysy's house."]
        }
      },
      {
        id: "dad-parador",
        name: { es: "Padre", en: "Dad" },
        x: 245,
        y: 390,
        skin: "#c98b5b",
        hair: "#2c2520",
        shirt: "#f8fafc",
        shirtOutline: "#cbd5e1",
        wantsToTalk: true,
        moodLabel: { es: "Polo blanco · En el parador", en: "White polo · At the parador" },
        dialogue: {
          es: ["Tomamos un respiro aquí en el parador y seguimos rumbo a casa de Steysy."],
          en: ["Taking a quick break here at the parador before heading to Steysy's house."]
        }
      }
    ]
  },
  {
    id: "steysy-house",
    title: {
      es: "5. Final del día · Casa de Steysy (Nammigris, Padre, Steysy, Esterling y Brailing)",
      en: "5. End of the Day · Steysy's House (Nammigris, Dad, Steysy, Esterling & Brailing)"
    },
    type: "steysy-arrival",
    hasTraffic: false,
    npcs: [
      {
        id: "nammi-steysy-end",
        name: { es: "Nammigris", en: "Nammigris" },
        x: 475,
        y: 392,
        skin: "#ffe2ce",
        hair: "#e5be53",
        shirt: "#24324d",
        hasBlackBackpack: true,
        wantsToTalk: false,
        moodLabel: { es: "No habla · Llegando al final del día", en: "Doesn't speak · Arriving at the end of the day" },
        refusal: {
          es: "(Nammigris no habla; está aquí al cierre del día junto a Steysy, tu padre, Esterling y Brailing).",
          en: "(Nammigris doesn't speak; she's here at the end of the day alongside Steysy, your dad, Esterling, and Brailing)."
        },
        dialogue: { es: [""], en: [""] }
      },
      {
        id: "dad-steysy-end",
        name: { es: "Padre", en: "Dad" },
        x: 550,
        y: 395,
        skin: "#c98b5b",
        hair: "#2c2520",
        shirt: "#f8fafc",
        shirtOutline: "#cbd5e1",
        wantsToTalk: true,
        moodLabel: { es: "Polo blanco · Acompañando al final del día", en: "White polo · Accompanying at the end of the day" },
        dialogue: {
          es: ["Llegamos todos bien a casa de Steysy para cerrar el día en familia."],
          en: ["We all arrived safely at Steysy's house to wrap up the day together."]
        }
      },
      {
        id: "steysy-welcome",
        name: { es: "Steysy", en: "Steysy" },
        x: 635,
        y: 392,
        skin: "#d49e76",
        hair: "#2c1f18",
        shirt: "#3b2336",
        wantsToTalk: true,
        moodLabel: { es: "Recibiendo en casa · Fin del día", en: "Welcoming at home · End of day" },
        dialogue: {
          es: [
            "¡Llegaron sanos y salvos! Qué alegría verlos por aquí después de tanto viaje desde Santo Domingo.",
            "Pasen adelante y descansen, que hoy el día se cierra aquí en casa recibiéndolos a todos."
          ],
          en: [
            "You made it safe and sound! So good to see you here after the whole trip from Santo Domingo.",
            "Come on in and relax—today wraps up right here at home welcoming all of you."
          ]
        }
      },
      {
        id: "esterling-welcome",
        name: { es: "Esterling", en: "Esterling" },
        x: 725,
        y: 392,
        skin: "#6e442b",
        hair: "#1c1918",
        shirt: "#1e222b",
        wantsToTalk: true,
        moodLabel: { es: "Recibiendo en casa", en: "Welcoming at home" },
        dialogue: {
          es: ["¡Klok, llegó la comitiva completa desde la capital! Aquí los recibimos en casa de Steysy, pónganse cómodos."],
          en: ["What's good, the full crew made it from the capital! We're welcoming you at Steysy's house—make yourselves at home."]
        }
      },
      {
        id: "brailing-welcome",
        name: { es: "Brailing", en: "Brailing" },
        x: 810,
        y: 414,
        skin: "#5a3721",
        hair: "#18181b",
        shirt: "#283645",
        isChild: true,
        paceMinX: 775,
        paceMaxX: 895,
        paceSpeed: 1.45,
        wantsToTalk: true,
        moodLabel: { es: "Niño de 7 años · Moviéndose de un lado a otro", en: "7-year-old boy · Pacing side to side" },
        dialogue: {
          es: ["¡El hueso Darlyng y quién es ella?! ¡Qué bacana!"],
          en: ["Darlyng's the bone and who is she?! So cool!"]
        }
      }
    ]
  },
  {
    id: "river-motos-sept13",
    title: {
      es: "6. 13 de septiembre de 2026 · Salida al río y motores en familia",
      en: "6. September 13, 2026 · Family River Outing & Motorcycles"
    },
    type: "river-motos",
    hasTraffic: false,
    npcs: [
      {
        id: "nammi-river",
        name: { es: "Nammigris", en: "Nammigris" },
        x: 430,
        y: 382,
        skin: "#ffe2ce",
        hair: "#e5be53",
        shirt: "#24324d",
        hasBlackBackpack: true,
        wantsToTalk: false,
        moodLabel: { es: "No habla · En el río y los motores", en: "Doesn't speak · At the river & bikes" },
        refusal: {
          es: "(Nammigris no habla; disfruta tranquila del agua del río y de los motores junto a la familia y los amigos).",
          en: "(Nammigris doesn't speak; she enjoys the river water and motorcycles peacefully alongside family and friends)."
        },
        dialogue: { es: [""], en: [""] }
      },
      {
        id: "tio-chabe",
        name: { es: "Tío Chabe", en: "Uncle Chabe" },
        x: 245,
        y: 392,
        skin: "#9c633b",
        hair: "#27272a",
        shirt: "#334155",
        wantsToTalk: true,
        moodLabel: { es: "Familia en el río", en: "Family at the river" },
        dialogue: {
          es: ["¡Qué buena tarde de río y motores en familia! El agua está fresca y el ambiente está nitidísimo."],
          en: ["What a great afternoon of river and bikes with the family! The water is cool and the vibe is awesome."]
        }
      },
      {
        id: "tia-chabe",
        name: { es: "Tía Chabe", en: "Aunt Chabe" },
        x: 325,
        y: 392,
        skin: "#a86c43",
        hair: "#1f1916",
        shirt: "#4c2a3c",
        wantsToTalk: true,
        moodLabel: { es: "Familia en el río", en: "Family at the river" },
        dialogue: {
          es: ["Qué lindo verlos compartir así en el río con todos. Cuídense en el agua y en los motores."],
          en: ["So nice seeing you all share this river day together. Stay safe in the water and on the bikes."]
        }
      },
      {
        id: "hector-jr",
        name: { es: "Héctor Junior", en: "Hector Junior" },
        x: 525,
        y: 396,
        skin: "#b87a4e",
        hair: "#18181b",
        shirt: "#1e3a5f",
        wantsToTalk: true,
        moodLabel: { es: "Primo · Río y motores", en: "Cousin · River & bikes" },
        dialogue: {
          es: ["¡Dale al agua y después damos otra vuelta en motor! Qué día tan duro."],
          en: ["Jump in the water and then let's take another ride on the bikes! What an awesome day."]
        }
      },
      {
        id: "brayling-river",
        name: { es: "Brayling", en: "Brayling" },
        x: 615,
        y: 398,
        skin: "#6b4228",
        hair: "#18181b",
        shirt: "#294235",
        wantsToTalk: true,
        moodLabel: { es: "Primo · Río y motores", en: "Cousin · River & bikes" },
        dialogue: {
          es: ["¡El río está buenísimo para nadar y los motores suenan nítido por aquí!"],
          en: ["The river is great for swimming and the bikes sound awesome out here!"]
        }
      },
      {
        id: "chiquito-moto",
        name: { es: "Chiquito", en: "Chiquito" },
        x: 725,
        y: 394,
        skin: "#c48456",
        hair: "#1e1b18",
        shirt: "#1f2937",
        hasMoto: true,
        motoColor: "#ef4444",
        motoLabel: "Kites 725",
        wantsToTalk: true,
        moodLabel: { es: "Con su motor Kites 725", en: "With his Kites 725 bike" },
        dialogue: {
          es: ["Aquí está la Kites 725 lista para el paseo después de un buen baño en el río."],
          en: ["The Kites 725 is ready for the ride after a good swim in the river."]
        }
      },
      {
        id: "ian-moto",
        name: { es: "Ian", en: "Ian" },
        x: 845,
        y: 394,
        skin: "#c98b5b",
        hair: "#231f1e",
        shirt: "#172554",
        hasMoto: true,
        motoColor: "#2563eb",
        motoLabel: "X100 Azul",
        wantsToTalk: true,
        moodLabel: { es: "Con su X100 azul", en: "With his blue X100 bike" },
        dialogue: {
          es: ["La X100 azul está encendida y lista. ¡Vamos a disfrutar este 13 de septiembre en familia!"],
          en: ["The blue X100 is fired up and ready. Let's enjoy this September 13 with the family!"]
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
        name: { es: "Nammigris", en: "Nammigris" },
        x: 520,
        y: 392,
        skin: "#ffe2ce",
        hair: "#e5be53",
        shirt: "#24324d",
        hasBlackBackpack: true,
        wantsToTalk: false,
        moodLabel: { es: "No habla · Historias aparte", en: "Doesn't speak · Side stories" },
        refusal: {
          es: "(Nammigris no habla; espacio reservado para historias fuera de la cronología principal).",
          en: "(Nammigris doesn't speak; space reserved for stories outside the main timeline)."
        },
        dialogue: { es: [""], en: [""] }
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

const c4Modal = document.getElementById("c4-modal");
const c4BoardEl = document.getElementById("c4-board");
const c4StatusEl = document.getElementById("c4-status");
const btnCloseC4 = document.getElementById("btn-close-c4");
const btnC4Reset = document.getElementById("btn-c4-reset");
const btnC4DriveOn = document.getElementById("btn-c4-drive-on");

const dialogueCard = document.getElementById("dialogue-card");
const dlgSpeaker = document.getElementById("dlg-speaker");
const dlgMood = document.getElementById("dlg-mood");
const dlgText = document.getElementById("dlg-text");
const btnCloseDlg = document.getElementById("btn-close-dlg");
const btnNextLine = document.getElementById("btn-next-line");
const btnActionExtra = document.getElementById("btn-action-extra");
const btnActionExtra2 = document.getElementById("btn-action-extra-2");

/* ================= JUGADOR Y CONTROLES ================= */
const player = {
  x: 150,
  y: 395,
  speed: 4.3,
  skin: "#d59868",
  hair: "#4a3728",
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
  c4Modal.classList.add("hidden");
  tttModal.classList.remove("hidden");
  resetTttGame();
}

/* ================= MINIJUEGO 4 EN RAYA (CONNECT 4, 6x7) ================= */
const C4_ROWS = 6;
const C4_COLS = 7;
let c4Grid = [];
let c4GameOver = false;

function checkC4Winner(grid) {
  const dirs = [
    [0, 1],
    [1, 0],
    [1, 1],
    [1, -1]
  ];
  for (let r = 0; r < C4_ROWS; r++) {
    for (let c = 0; c < C4_COLS; c++) {
      const p = grid[r][c];
      if (!p) continue;
      for (const [dr, dc] of dirs) {
        let count = 1;
        for (let k = 1; k < 4; k++) {
          const nr = r + dr * k;
          const nc = c + dc * k;
          if (nr >= 0 && nr < C4_ROWS && nc >= 0 && nc < C4_COLS && grid[nr][nc] === p) {
            count++;
          } else {
            break;
          }
        }
        if (count === 4) return p;
      }
    }
  }
  const full = grid.every((row) => row.every((cell) => cell !== ""));
  return full ? "draw" : null;
}

function dropC4Disc(col, token) {
  for (let r = C4_ROWS - 1; r >= 0; r--) {
    if (c4Grid[r][col] === "") {
      c4Grid[r][col] = token;
      return r;
    }
  }
  return -1;
}

function resetC4Game() {
  c4Grid = Array.from({ length: C4_ROWS }, () => Array(C4_COLS).fill(""));
  c4GameOver = false;
  c4StatusEl.textContent =
    lang === "es" ? "Tu turno (Amarillo) contra Nammigris (Rosa)" : "Your turn (Yellow) vs Nammigris (Pink)";
  renderC4Board();
}

function handleC4ColumnClick(col) {
  if (c4GameOver) return;
  if (dropC4Disc(col, "Y") === -1) return;

  let result = checkC4Winner(c4Grid);
  if (!result) {
    const validCols = [];
    for (let c = 0; c < C4_COLS; c++) {
      if (c4Grid[0][c] === "") validCols.push(c);
    }
    if (validCols.length > 0) {
      const botCol = validCols[Math.floor(Math.random() * validCols.length)];
      dropC4Disc(botCol, "P");
    }
    result = checkC4Winner(c4Grid);
  }

  if (result) {
    c4GameOver = true;
    if (result === "Y") {
      c4StatusEl.textContent = lang === "es" ? "¡Conectaste 4 en Raya! 🎉" : "You got 4 in a row! 🎉";
    } else if (result === "P") {
      c4StatusEl.textContent = lang === "es" ? "¡Nammigris hizo 4 en Raya! 😄" : "Nammigris got 4 in a row! 😄";
    } else {
      c4StatusEl.textContent = lang === "es" ? "¡Empate en 4 en Raya!" : "It's a tie!";
    }
  }
  renderC4Board();
}

function renderC4Board() {
  c4BoardEl.innerHTML = "";
  c4BoardEl.style.display = "grid";
  c4BoardEl.style.gridTemplateColumns = `repeat(${C4_COLS}, 1fr)`;
  c4BoardEl.style.gap = "5px";
  c4BoardEl.style.background = "#1d4ed8";
  c4BoardEl.style.padding = "8px";
  c4BoardEl.style.borderRadius = "12px";
  c4BoardEl.style.maxWidth = "280px";
  c4BoardEl.style.margin = "0 auto 14px";

  for (let r = 0; r < C4_ROWS; r++) {
    for (let c = 0; c < C4_COLS; c++) {
      const cell = document.createElement("button");
      cell.type = "button";
      cell.style.aspectRatio = "1 / 1";
      cell.style.borderRadius = "999px";
      cell.style.border = "1px solid rgba(15, 23, 42, 0.35)";
      cell.style.cursor = "pointer";
      const val = c4Grid[r][c];
      cell.style.background = val === "Y" ? "#facc15" : val === "P" ? "#f472b6" : "#0f172a";
      cell.addEventListener("click", () => handleC4ColumnClick(c));
      c4BoardEl.appendChild(cell);
    }
  }
}

function openC4Modal() {
  closeDialogue();
  tttModal.classList.add("hidden");
  c4Modal.classList.remove("hidden");
  resetC4Game();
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
      ? "Esa fue nuestra primera foto. Al verte por primera vez sentí algo tan hermoso en el corazón; tú saliste perfecta y hermosa, aunque yo haya salido con los ojos raros."
      : "That was our first photo. Seeing you for the first time made my heart feel something so beautiful; you looked perfect and lovely, even if I ended up with funny-looking eyes.";
  btnClosePhoto.textContent =
    lang === "es" ? "Guardar foto y tomar maleta" : "Save photo & take suitcase";

  document.getElementById("ttt-title").textContent =
    lang === "es" ? "Teléfono · 0 Mata 0" : "Phone · Tic-Tac-Toe";
  btnTttReset.textContent = lang === "es" ? "Nueva partida" : "New game";
  btnTttDriveOn.textContent = lang === "es" ? "Llegar al Parador →" : "Arrive at Parador →";

  document.getElementById("c4-title").textContent =
    lang === "es" ? "Teléfono · 4 en Raya" : "Phone · Connect 4";
  btnC4Reset.textContent = lang === "es" ? "Nueva partida" : "New game";
  btnC4DriveOn.textContent = lang === "es" ? "Llegar al Parador →" : "Arrive at Parador →";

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
  riverSplashTimer = 0;
  closeDialogue();
  photoModal.classList.add("hidden");
  tttModal.classList.add("hidden");
  c4Modal.classList.add("hidden");

  const scene = scenes[currentSceneIdx];
  if (scene.type === "crossing") {
    player.x = 240;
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
  let minDist = 88;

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
  btnActionExtra2.classList.add("hidden");
  activeDialogueNpc = null;
  activeDialogueStep = 0;
}

function renderDialogueBox() {
  const t = uiStrings[lang];
  if (!activeDialogueNpc) return;

  dlgSpeaker.textContent = activeDialogueNpc.name[lang];
  dlgMood.textContent = `· ${activeDialogueNpc.moodLabel[lang]}`;
  btnActionExtra.classList.add("hidden");
  btnActionExtra2.classList.add("hidden");

  if (!activeDialogueNpc.wantsToTalk) {
    dlgText.textContent = activeDialogueNpc.refusal[lang];
    if (activeDialogueNpc.id === "nammi-building") {
      btnActionExtra.classList.remove("hidden");
      btnActionExtra.textContent = t.takePhotoBtn;
    } else if (activeDialogueNpc.id === "nammi-car") {
      btnActionExtra.classList.remove("hidden");
      btnActionExtra.textContent = t.openPhoneBtn;
      btnActionExtra2.classList.remove("hidden");
      btnActionExtra2.textContent = t.openC4Btn;
    } else if (activeDialogueNpc.id === "nammi-river") {
      btnActionExtra.classList.remove("hidden");
      btnActionExtra.textContent = t.swimRiverBtn;
    }
    btnNextLine.textContent = t.closeBtn;
    return;
  }

  const lines = activeDialogueNpc.dialogue[lang];
  dlgText.textContent = lines[activeDialogueStep] || lines[0];
  if (activeDialogueNpc.id === "chiquito-moto" || activeDialogueNpc.id === "ian-moto") {
    btnActionExtra.classList.remove("hidden");
    btnActionExtra.textContent = t.swimRiverBtn;
  }
  btnNextLine.textContent = activeDialogueStep < lines.length - 1 ? t.continueBtn : t.closeBtn;
}

function triggerInteract() {
  const scene = scenes[currentSceneIdx];

  if (scene.type === "building" && player.x > 840 && dialogueCard.classList.contains("hidden")) {
    storyFlags.carryingSuitcase = true;
    enterGame(1);
    return;
  }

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
    btnActionExtra.classList.add("hidden");
    btnActionExtra2.classList.add("hidden");
    if (scene.type === "river-motos") {
      btnActionExtra.classList.remove("hidden");
      btnActionExtra.textContent = uiStrings[lang].swimRiverBtn;
    }
    btnNextLine.textContent = uiStrings[lang].closeBtn;
    return;
  }

  activeDialogueNpc = npc;
  activeDialogueStep = 0;
  dialogueCard.classList.remove("hidden");
  renderDialogueBox();
}

/* ================= DIBUJO DE MALETAS, MOTOS Y VEHÍCULOS ================= */
function drawLuggageSet(x, y, includeBig = true) {
  if (includeBig) {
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

  const blackX = includeBig ? x + 31 : x;
  ctx.fillStyle = "#0f172a";
  ctx.beginPath();
  ctx.roundRect(blackX, y - 28, 19, 30, 4);
  ctx.fill();
  ctx.strokeStyle = "#94a3b8";
  ctx.lineWidth = 2;
  ctx.strokeRect(blackX + 5, y - 36, 9, 8);
}

function drawMotorcycle(x, y, color, label) {
  ctx.save();
  ctx.translate(x, y);

  ctx.fillStyle = "rgba(0,0,0,0.35)";
  ctx.beginPath();
  ctx.ellipse(0, 26, 34, 7, 0, 0, Math.PI * 2);
  ctx.fill();

  // Ruedas
  ctx.strokeStyle = "#0f172a";
  ctx.lineWidth = 5;
  ctx.beginPath();
  ctx.arc(-20, 16, 10, 0, Math.PI * 2);
  ctx.arc(20, 16, 10, 0, Math.PI * 2);
  ctx.stroke();

  // Chasis y tanque
  ctx.fillStyle = color;
  ctx.beginPath();
  ctx.roundRect(-18, -2, 34, 12, 5);
  ctx.fill();

  // Manillar y escape
  ctx.strokeStyle = "#cbd5e1";
  ctx.lineWidth = 2.5;
  ctx.beginPath();
  ctx.moveTo(8, -2);
  ctx.lineTo(14, -13);
  ctx.moveTo(-18, 8);
  ctx.lineTo(-30, 6);
  ctx.stroke();

  ctx.fillStyle = "#f8fafc";
  ctx.font = "700 10px system-ui, sans-serif";
  ctx.textAlign = "center";
  ctx.fillText(label, 0, -18);

  ctx.restore();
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

  ctx.fillStyle = "#3f3835";
  ctx.fillRect(0, 322, canvas.width, canvas.height - 322);

  ctx.fillStyle = "#92400e";
  ctx.fillRect(415, 385, 120, 14);
  ctx.fillRect(468, 399, 14, 42);
  ctx.fillStyle = "#ffffff";
  ctx.beginPath();
  ctx.ellipse(445, 382, 14, 5, 0, 0, Math.PI * 2);
  ctx.ellipse(505, 382, 14, 5, 0, 0, Math.PI * 2);
  ctx.fill();
}

function drawSteysyArrivalScene() {
  ctx.fillStyle = "#201a2c";
  ctx.fillRect(0, 0, canvas.width, 320);

  ctx.fillStyle = "#475569";
  ctx.fillRect(445, 125, 420, 205);
  ctx.fillStyle = "#1e293b";
  ctx.beginPath();
  ctx.moveTo(425, 125);
  ctx.lineTo(655, 68);
  ctx.lineTo(885, 125);
  ctx.closePath();
  ctx.fill();

  ctx.fillStyle = "#fde68a";
  ctx.font = "700 13px system-ui, sans-serif";
  ctx.textAlign = "center";
  ctx.fillText(lang === "es" ? "Casa de Steysy · Fin del día" : "Steysy's House · End of Day", 655, 152);

  drawWhiteRav4(45, 270, 0.9);

  ctx.fillStyle = "#333842";
  ctx.fillRect(0, 330, canvas.width, canvas.height - 330);
  drawLuggageSet(395, 430, true);
}

function drawRiverMotosScene() {
  const sky = ctx.createLinearGradient(0, 0, 0, 170);
  sky.addColorStop(0, "#1e3a5f");
  sky.addColorStop(1, "#60a5fa");
  ctx.fillStyle = sky;
  ctx.fillRect(0, 0, canvas.width, 170);

  // Vegetación de orilla
  ctx.fillStyle = "#166534";
  ctx.fillRect(0, 145, canvas.width, 45);
  ctx.fillStyle = "#22c55e";
  for (let x = 30; x < canvas.width; x += 95) {
    ctx.beginPath();
    ctx.arc(x, 142, 26, 0, Math.PI * 2);
    ctx.fill();
  }

  // Río azul con ondas animadas
  const water = ctx.createLinearGradient(0, 185, 0, 335);
  water.addColorStop(0, "#0284c7");
  water.addColorStop(1, "#0369a1");
  ctx.fillStyle = water;
  ctx.fillRect(0, 185, canvas.width, 150);

  const waveOffset = (Date.now() * 0.04) % 80;
  ctx.strokeStyle = "rgba(224, 242, 254, 0.45)";
  ctx.lineWidth = 2;
  for (let y = 205; y < 325; y += 28) {
    for (let x = -80; x < canvas.width + 80; x += 80) {
      ctx.beginPath();
      ctx.moveTo(x + waveOffset, y);
      ctx.quadraticCurveTo(x + waveOffset + 20, y - 6, x + waveOffset + 40, y);
      ctx.stroke();
    }
  }

  // Orilla y zona de motores
  ctx.fillStyle = "#3f5e47";
  ctx.fillRect(0, 335, canvas.width, canvas.height - 335);
  ctx.fillStyle = "#4b5563";
  ctx.fillRect(670, 345, 270, 170);

  drawMotorcycle(725, 435, "#ef4444", "Kites 725");
  drawMotorcycle(845, 435, "#2563eb", "X100 Azul");

  if (riverSplashTimer > 0) {
    const r = ((60 - riverSplashTimer) % 24) + 12;
    ctx.strokeStyle = "rgba(186, 230, 253, 0.85)";
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.ellipse(player.x, player.y + 38, r * 1.6, r * 0.55, 0, 0, Math.PI * 2);
    ctx.stroke();
  }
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

  if (person.isCat) {
    const { x, y, paceDir = 1 } = person;
    const hop = Math.abs(Math.sin(Date.now() * 0.01)) * 4;

    ctx.save();
    ctx.translate(x, y - hop);

    ctx.fillStyle = "rgba(0,0,0,0.32)";
    ctx.beginPath();
    ctx.ellipse(0, 14 + hop, 15, 4.5, 0, 0, Math.PI * 2);
    ctx.fill();

    ctx.strokeStyle = "#f59e0b";
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(-12 * paceDir, 2);
    ctx.quadraticCurveTo(-22 * paceDir, -10, -18 * paceDir, -16);
    ctx.stroke();

    ctx.fillStyle = "#f59e0b";
    ctx.beginPath();
    ctx.ellipse(0, 2, 13, 8, 0, 0, Math.PI * 2);
    ctx.fill();

    const headX = 10 * paceDir;
    ctx.beginPath();
    ctx.arc(headX, -5, 8.5, 0, Math.PI * 2);
    ctx.fill();

    ctx.beginPath();
    ctx.moveTo(headX - 6, -10);
    ctx.lineTo(headX - 4, -17);
    ctx.lineTo(headX - 1, -12);
    ctx.closePath();
    ctx.fill();

    ctx.beginPath();
    ctx.moveTo(headX + 1, -12);
    ctx.lineTo(headX + 4, -17);
    ctx.lineTo(headX + 6, -10);
    ctx.closePath();
    ctx.fill();

    ctx.fillStyle = "#0f172a";
    ctx.beginPath();
    ctx.arc(headX + 2.5 * paceDir, -5, 1.5, 0, Math.PI * 2);
    ctx.fill();

    if (isHighlighted) {
      ctx.strokeStyle = "#facc15";
      ctx.lineWidth = 2;
      ctx.strokeRect(-20, -22, 42, 38);
    }

    ctx.restore();

    ctx.fillStyle = "#fde68a";
    ctx.font = "700 12px system-ui, sans-serif";
    ctx.textAlign = "center";
    ctx.fillText(label, x, y - 26);
    return;
  }

  const { x, y, skin, hair, shirt, shirtOutline, hasBlackBackpack, isChild } = person;
  const scale = isChild ? 0.68 : 1;

  ctx.save();
  ctx.translate(x, y);
  ctx.scale(scale, scale);

  ctx.fillStyle = "rgba(0,0,0,0.36)";
  ctx.beginPath();
  ctx.ellipse(0, 42, 23, 7, 0, 0, Math.PI * 2);
  ctx.fill();

  if (hasBlackBackpack) {
    ctx.fillStyle = "#090d16";
    ctx.beginPath();
    ctx.roundRect(11, -2, 12, 28, 5);
    ctx.fill();
  }

  ctx.fillStyle = shirt;
  ctx.beginPath();
  ctx.roundRect(-16, -4, 32, 44, 9);
  ctx.fill();
  if (shirtOutline) {
    ctx.strokeStyle = shirtOutline;
    ctx.lineWidth = 1.5;
    ctx.stroke();
  }

  ctx.fillStyle = skin;
  ctx.beginPath();
  ctx.arc(0, -20, 16, 0, Math.PI * 2);
  ctx.fill();

  ctx.fillStyle = hair;
  ctx.beginPath();
  ctx.arc(0, -24, 16, Math.PI, 0);
  ctx.fill();

  if (carryingSuitcase) {
    ctx.fillStyle = "#f472b6";
    ctx.fillRect(20, 6, 20, 17);
    ctx.fillStyle = "#f8fafc";
    ctx.fillRect(20, 23, 20, 18);
  }

  if (isHighlighted) {
    ctx.strokeStyle = "#facc15";
    ctx.lineWidth = 2.5;
    ctx.strokeRect(-24, -44, 48, 92);
  }

  ctx.restore();

  ctx.fillStyle = "#ffffff";
  ctx.font = "700 13px system-ui, sans-serif";
  ctx.textAlign = "center";
  const labelY = isChild ? y - 42 : y - 50;
  const badge = canTalk ? "" : " · (No habla)";
  ctx.fillText(`${label}${badge}`, x, labelY);
}

/* ================= BUCLE PRINCIPAL ================= */
function updateWorld() {
  if (riverSplashTimer > 0) riverSplashTimer -= 1;
  if (gameScreen.classList.contains("hidden")) return;
  if (
    !photoModal.classList.contains("hidden") ||
    !tttModal.classList.contains("hidden") ||
    !c4Modal.classList.contains("hidden")
  ) {
    return;
  }

  const scene = scenes[currentSceneIdx];

  scene.npcs.forEach((npc) => {
    if (npc.paceMinX !== undefined && npc.paceMaxX !== undefined) {
      if (!npc.paceDir) npc.paceDir = 1;
      npc.x += (npc.paceSpeed || 1.4) * npc.paceDir;
      if (npc.x >= npc.paceMaxX) {
        npc.x = npc.paceMaxX;
        npc.paceDir = -1;
      } else if (npc.x <= npc.paceMinX) {
        npc.x = npc.paceMinX;
        npc.paceDir = 1;
      }
    }
  });

  if (moveKeys.left) player.x -= player.speed;
  if (moveKeys.right) player.x += player.speed;
  if (moveKeys.up) player.y -= player.speed * 0.78;
  if (moveKeys.down) player.y += player.speed * 0.78;

  player.x = Math.max(38, Math.min(canvas.width - 38, player.x));

  if (scene.type === "crossing") {
    player.y = Math.max(195, Math.min(canvas.height - 45, player.y));
  } else if (scene.type === "river-motos") {
    player.y = Math.max(230, Math.min(canvas.height - 52, player.y));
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
        player.x = 240;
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
  else if (scene.type === "river-motos") drawRiverMotosScene();
  else drawRandomDayScene();

  const near = findNearestNpc();
  scene.npcs.forEach((npc) => {
    drawPerson(npc, npc.name[lang], near && near.id === npc.id, npc.wantsToTalk, false);
  });

  if (scene.type === "crossing") {
    drawPerson(
      {
        x: player.x - 42,
        y: player.y + 3,
        skin: "#ffe2ce",
        hair: "#e5be53",
        shirt: "#24324d",
        hasBlackBackpack: true
      },
      "Nammigris",
      false,
      false,
      false
    );
    drawPerson(
      {
        x: player.x + 40,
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
        x: player.x + 80,
        y: player.y + 4,
        skin: "#c98b5b",
        hair: "#2c2520",
        shirt: "#f8fafc",
        shirtOutline: "#cbd5e1"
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
btnStartSide.addEventListener("click", () => enterGame(7));
btnBackMenu.addEventListener("click", returnToMenu);

btnSwitchScene.addEventListener("click", () => {
  enterGame((currentSceneIdx + 1) % scenes.length);
});

btnInteract.addEventListener("click", triggerInteract);
btnNextLine.addEventListener("click", triggerInteract);
btnCloseDlg.addEventListener("click", closeDialogue);

btnActionExtra.addEventListener("click", () => {
  if (!activeDialogueNpc && scenes[currentSceneIdx]?.type === "river-motos") {
    riverSplashTimer = 60;
    dlgText.textContent =
      lang === "es"
        ? "¡Chapuzón en el río! Agua fresca con toda la familia antes de seguir en motor."
        : "River splash! Cool water with the whole family before riding the bikes again.";
    return;
  }
  if (!activeDialogueNpc) return;
  if (activeDialogueNpc.id === "nammi-building") {
    closeDialogue();
    cameraFlash.classList.remove("hidden");
    setTimeout(() => cameraFlash.classList.add("hidden"), 180);
    photoModal.classList.remove("hidden");
  } else if (activeDialogueNpc.id === "nammi-car") {
    openTttModal();
  } else if (
    activeDialogueNpc.id === "nammi-river" ||
    activeDialogueNpc.id === "chiquito-moto" ||
    activeDialogueNpc.id === "ian-moto"
  ) {
    riverSplashTimer = 60;
    dlgText.textContent =
      lang === "es"
        ? "¡Compartiendo un buen baño en el río y motores en familia este 13 de septiembre!"
        : "Sharing a great river swim and motorcycles with the family this September 13!";
  }
});

btnActionExtra2.addEventListener("click", () => {
  if (!activeDialogueNpc) return;
  if (activeDialogueNpc.id === "nammi-car") {
    openC4Modal();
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

btnCloseC4.addEventListener("click", () => c4Modal.classList.add("hidden"));
btnC4Reset.addEventListener("click", resetC4Game);
btnC4DriveOn.addEventListener("click", () => {
  c4Modal.classList.add("hidden");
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