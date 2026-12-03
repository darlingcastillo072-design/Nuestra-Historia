/* ================= ESTADO GLOBAL ================= */
let lang = "es";
let currentSceneIdx = 0;
let activeDialogueNpc = null;
let activeDialogueStep = 0;

/* ================= TEXTOS DE INTERFAZ ================= */
const uiStrings = {
  es: {
    date: "7 DE SEPTIEMBRE – 25 DE NOVIEMBRE, 2026",
    title: "Nuestra Historia",
    desc: "Desde el primer encuentro en Santo Domingo hasta cada tarde juntos en Higüey, camina por nuestros recuerdos e interactúa con cada momento.",
    startMain: "Iniciar Nuestra Historia",
    startSide: "Historias Aparte / Días Randoms",
    backMenu: "← Menú",
    switchScene: "Siguiente lugar",
    interact: "Interactuar",
    continueBtn: "Continuar",
    closeBtn: "Cerrar",
    tip: "Muévete con WASD / Flechas o botones · Interactúa con E",
    noOneNear: "Camina cerca de alguien para intentar hablar."
  },
  en: {
    date: "SEPTEMBER 7 – NOVEMBER 25, 2026",
    title: "Our Story",
    desc: "From our first meeting in Santo Domingo to every afternoon together in Higüey, walk through our memories and interact with every moment.",
    startMain: "Start Our Story",
    startSide: "Side Stories / Random Days",
    backMenu: "← Menu",
    switchScene: "Next place",
    interact: "Interact",
    continueBtn: "Continue",
    closeBtn: "Close",
    tip: "Move with WASD / Arrows or pad · Interact with E",
    noOneNear: "Walk closer to someone to try talking."
  }
};

/* ================= ESCENAS Y PERSONAJES ================= */
const scenes = [
  {
    id: "santo-domingo",
    title: {
      es: "Santo Domingo · AFS International (7 Sep 2026)",
      en: "Santo Domingo · AFS International (Sep 7, 2026)"
    },
    type: "city",
    hasTraffic: true,
    npcs: [
      {
        id: "nammi",
        name: { es: "Nammigris", en: "Nammigris" },
        x: 610,
        y: 392,
        hair: "#e5be53",
        shirt: "#24324d",
        skin: "#ffe2ce",
        wantsToTalk: true,
        moodLabel: {
          es: "Aprendiendo español poco a poco",
          en: "Learning Spanish little by little"
        },
        refusal: {
          es: "Nammigris sonríe tímida mirando los edificios; todavía busca las palabras en español.",
          en: "Nammigris smiles shyly looking at the buildings; still searching for Spanish words."
        },
        dialogue: {
          es: [
            "Hola... eh, perdón. Yo... todavía no hablar bien español.",
            "Es nuestra primera vez aquí en Santo Domingo. Gracias por venir con tu mamá y tu papá a buscarme... poco a poco voy a aprender."
          ],
          en: [
            "Hola... uh, sorry. I... still don't speak Spanish well.",
            "It's our first time meeting here in Santo Domingo. Thank you for coming with your mom and dad to pick me up... little by little I'll learn."
          ]
        }
      },
      {
        id: "mom",
        name: { es: "Madre", en: "Mom" },
        x: 410,
        y: 395,
        hair: "#5c3822",
        shirt: "#253149",
        skin: "#c98b5b",
        wantsToTalk: true,
        moodLabel: { es: "Contenta", en: "Happy" },
        refusal: {
          es: "Tu madre está pendiente al tránsito en este momento.",
          en: "Your mom is watching the traffic right now."
        },
        dialogue: {
          es: [
            "¡Por fin llegamos a Santo Domingo! Háblale despacio y con cariño, que apenas está empezando con el español."
          ],
          en: [
            "We finally made it to Santo Domingo! Speak slowly and warmly to her, she's just starting out with Spanish."
          ]
        }
      },
      {
        id: "dad",
        name: { es: "Padre", en: "Dad" },
        x: 775,
        y: 395,
        hair: "#171413",
        shirt: "#1f2937",
        skin: "#c98b5b",
        wantsToTalk: false,
        moodLabel: { es: "Ocupado con el tapón", en: "Busy with traffic" },
        refusal: {
          es: "Tu padre está pendiente a los carros del tapón en la avenida y no puede hablar ahora mismo.",
          en: "Your dad is watching the cars in the traffic jam on the avenue and can't talk right now."
        },
        dialogue: {
          es: ["Todo bajo control."],
          en: ["Everything under control."]
        }
      }
    ]
  },
  {
    id: "higuey-camry",
    title: {
      es: "Higüey · Tarde, Camry 2010 y Wendy's",
      en: "Higüey · Afternoon, 2010 Camry & Wendy's"
    },
    type: "higuey",
    hasTraffic: false,
    npcs: [
      {
        id: "nammi-2",
        name: { es: "Nammigris", en: "Nammigris" },
        x: 560,
        y: 392,
        hair: "#e5be53",
        shirt: "#24324d",
        skin: "#ffe2ce",
        wantsToTalk: true,
        moodLabel: { es: "Ya entiende mucho más español", en: "Understands much more Spanish now" },
        refusal: {
          es: "Nammigris está concentrada riéndose con el teléfono.",
          en: "Nammigris is focused laughing at the phone."
        },
        dialogue: {
          es: [
            "¡Mira cuánto español ya entiendo comparado con aquel día en Santo Domingo!",
            "¿Nos montamos en el Camry 2010 de Óscar y vamos tranquilos a Wendy's?"
          ],
          en: [
            "Look how much Spanish I understand now compared to that day in Santo Domingo!",
            "Shall we hop into Óscar's 2010 Camry and head peacefully to Wendy's?"
          ]
        }
      },
      {
        id: "steysy",
        name: { es: "Steysy", en: "Steysy" },
        x: 290,
        y: 395,
        hair: "#2c1f18",
        shirt: "#3b2336",
        skin: "#d49e76",
        wantsToTalk: false,
        moodLabel: { es: "No quiere hablar", en: "Doesn't want to talk" },
        refusal: {
          es: "Steysy está molesta y no quiere hablar contigo en este momento.",
          en: "Steysy is upset and doesn't want to talk to you right now."
        },
        dialogue: {
          es: ["..."],
          en: ["..."]
        }
      },
      {
        id: "esterling",
        name: { es: "Esterling", en: "Esterling" },
        x: 365,
        y: 398,
        hair: "#1c1918",
        shirt: "#1e222b",
        skin: "#6e442b",
        wantsToTalk: false,
        moodLabel: { es: "No quiere hablar", en: "Doesn't want to talk" },
        refusal: {
          es: "Esterling se queda serio mirando hacia otro lado y tampoco quiere hablar ahora.",
          en: "Esterling stays serious looking away and doesn't want to talk either."
        },
        dialogue: {
          es: ["..."],
          en: ["..."]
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
const dialogueCard = document.getElementById("dialogue-card");
const dlgSpeaker = document.getElementById("dlg-speaker");
const dlgMood = document.getElementById("dlg-mood");
const dlgText = document.getElementById("dlg-text");
const btnCloseDlg = document.getElementById("btn-close-dlg");
const btnNextLine = document.getElementById("btn-next-line");

/* ================= JUGADOR Y CONTROLES ================= */
const player = {
  x: 170,
  y: 395,
  speed: 4.3,
  skin: "#d59868",
  hair: "#171413",
  shirt: "#181c26"
};

const moveKeys = { up: false, down: false, left: false, right: false };

/* ================= TRÁFICO EN SANTO DOMINGO CADA 2 SEGUNDOS ================= */
const cars = [];
const carPalette = ["#ef4444", "#f59e0b", "#38bdf8", "#a855f7", "#10b981", "#f97316"];

function spawnTrafficCar() {
  const scene = scenes[currentSceneIdx];
  if (!scene || !scene.hasTraffic) return;

  // Evita que aparezcan encimados si el tapón llega hasta el borde izquierdo
  if (cars.some((c) => c.x < 120)) return;

  cars.push({
    x: -100,
    y: 304,
    w: 84,
    h: 34,
    speed: 1.5,
    color: carPalette[Math.floor(Math.random() * carPalette.length)]
  });
}

setInterval(spawnTrafficCar, 2000);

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
  player.x = 170;
  player.y = 395;
  closeDialogue();

  startScreen.classList.add("hidden");
  gameScreen.classList.remove("hidden");

  applyLanguage();
  if (scenes[currentSceneIdx].hasTraffic) {
    spawnTrafficCar();
  }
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
  let minDist = 82;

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
  activeDialogueNpc = null;
  activeDialogueStep = 0;
}

function renderDialogueBox() {
  const t = uiStrings[lang];
  if (!activeDialogueNpc) return;

  dlgSpeaker.textContent = activeDialogueNpc.name[lang];
  dlgMood.textContent = `· ${activeDialogueNpc.moodLabel[lang]}`;

  if (!activeDialogueNpc.wantsToTalk) {
    dlgText.textContent = activeDialogueNpc.refusal[lang];
    btnNextLine.textContent = t.closeBtn;
    return;
  }

  const lines = activeDialogueNpc.dialogue[lang];
  dlgText.textContent = lines[activeDialogueStep] || lines[0];
  btnNextLine.textContent = activeDialogueStep < lines.length - 1 ? t.continueBtn : t.closeBtn;
}

function triggerInteract() {
  // Si ya hay un diálogo abierto, avanza o cierra
  if (!dialogueCard.classList.contains("hidden")) {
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

/* ================= DIBUJO DE AMBIENTES ================= */
function drawSantoDomingoScene() {
  // Cielo
  const sky = ctx.createLinearGradient(0, 0, 0, 260);
  sky.addColorStop(0, "#121c30");
  sky.addColorStop(1, "#273f63");
  ctx.fillStyle = sky;
  ctx.fillRect(0, 0, canvas.width, 260);

  // Edificios de Santo Domingo
  const towers = [
    { x: 24, y: 72, w: 96, h: 188, c: "#1e293b" },
    { x: 136, y: 40, w: 112, h: 220, c: "#172033" },
    { x: 266, y: 88, w: 92, h: 172, c: "#243247" },
    { x: 378, y: 32, w: 134, h: 228, c: "#151e2e" },
    { x: 534, y: 74, w: 104, h: 186, c: "#1f2c40" },
    { x: 658, y: 48, w: 118, h: 212, c: "#182235" },
    { x: 794, y: 82, w: 140, h: 178, c: "#223046" }
  ];

  towers.forEach((b) => {
    ctx.fillStyle = b.c;
    ctx.fillRect(b.x, b.y, b.w, b.h);

    ctx.fillStyle = "rgba(253, 224, 71, 0.24)";
    for (let wy = b.y + 16; wy < b.y + b.h - 24; wy += 28) {
      for (let wx = b.x + 14; wx < b.x + b.w - 22; wx += 26) {
        ctx.fillRect(wx, wy, 10, 14);
      }
    }
  });

  // Cartel AFS International
  ctx.fillStyle = "#1e293b";
  ctx.fillRect(555, 198, 150, 42);
  ctx.strokeStyle = "#e2b857";
  ctx.lineWidth = 2;
  ctx.strokeRect(555, 198, 150, 42);
  ctx.fillStyle = "#fde68a";
  ctx.font = "700 12px system-ui, sans-serif";
  ctx.textAlign = "center";
  ctx.fillText("AFS INTERNATIONAL", 630, 223);

  // Avenida y tapón
  ctx.fillStyle = "#262b36";
  ctx.fillRect(0, 260, canvas.width, 92);

  ctx.strokeStyle = "#facc15";
  ctx.setLineDash([22, 18]);
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(0, 306);
  ctx.lineTo(canvas.width, 306);
  ctx.stroke();
  ctx.setLineDash([]);

  cars.forEach((c) => {
    ctx.fillStyle = c.color;
    ctx.beginPath();
    ctx.roundRect(c.x, c.y, c.w, c.h, 8);
    ctx.fill();

    ctx.fillStyle = "rgba(255,255,255,0.28)";
    ctx.fillRect(c.x + 14, c.y + 6, c.w - 28, 10);

    // Luces
    ctx.fillStyle = "#fef08a";
    ctx.fillRect(c.x + c.w - 5, c.y + 7, 5, 7);
    ctx.fillStyle = "#f87171";
    ctx.fillRect(c.x, c.y + 7, 5, 7);
  });

  // Acera
  ctx.fillStyle = "#3f4656";
  ctx.fillRect(0, 352, canvas.width, canvas.height - 352);
}

function drawHigueyScene() {
  // Cielo cálido de tarde en Higüey
  const sky = ctx.createLinearGradient(0, 0, 0, 280);
  sky.addColorStop(0, "#2b1d2e");
  sky.addColorStop(1, "#5c3842");
  ctx.fillStyle = sky;
  ctx.fillRect(0, 0, canvas.width, 280);

  // Casa de fondo
  ctx.fillStyle = "#33292a";
  ctx.fillRect(110, 140, 260, 190);
  ctx.fillStyle = "#7c2d12";
  ctx.beginPath();
  ctx.moveTo(95, 140);
  ctx.lineTo(240, 82);
  ctx.lineTo(385, 140);
  ctx.closePath();
  ctx.fill();

  // Camry 2010 estacionado a la derecha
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

  // Suelo
  ctx.fillStyle = "#3a3234";
  ctx.fillRect(0, 330, canvas.width, canvas.height - 330);
}

function drawPerson(person, label, isHighlighted, canTalk) {
  const { x, y, skin, hair, shirt } = person;

  // Sombra
  ctx.fillStyle = "rgba(0,0,0,0.36)";
  ctx.beginPath();
  ctx.ellipse(x, y + 42, 23, 7, 0, 0, Math.PI * 2);
  ctx.fill();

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

  if (isHighlighted) {
    ctx.strokeStyle = "#facc15";
    ctx.lineWidth = 2.5;
    ctx.strokeRect(x - 24, y - 44, 48, 92);
  }

  // Nombre y estado
  ctx.fillStyle = "#ffffff";
  ctx.font = "700 13px system-ui, sans-serif";
  ctx.textAlign = "center";
  const badge = canTalk ? "" : " · (No habla)";
  ctx.fillText(`${label}${badge}`, x, y - 50);
}

/* ================= BUCLE PRINCIPAL ================= */
function updateWorld() {
  if (gameScreen.classList.contains("hidden")) return;

  if (moveKeys.left) player.x -= player.speed;
  if (moveKeys.right) player.x += player.speed;
  if (moveKeys.up) player.y -= player.speed * 0.72;
  if (moveKeys.down) player.y += player.speed * 0.72;

  player.x = Math.max(38, Math.min(canvas.width - 38, player.x));
  player.y = Math.max(372, Math.min(canvas.height - 52, player.y));

  // Actualizar tráfico
  for (let i = cars.length - 1; i >= 0; i--) {
    const car = cars[i];
    const blockedAhead = cars.some(
      (other) => other !== car && other.x > car.x && other.x - car.x < car.w + 22
    );
    if (!blockedAhead) {
      car.x += car.speed;
    }
    if (car.x > canvas.width + 130) {
      cars.splice(i, 1);
    }
  }

  // Aviso de cercanía
  const near = findNearestNpc();
  if (near) {
    nearbyHint.classList.remove("hidden");
    nearbyHint.textContent =
      lang === "es"
        ? `[E] Interactuar con ${near.name.es}`
        : `[E] Interact with ${near.name.en}`;
  } else {
    nearbyHint.classList.add("hidden");
  }
}

function renderWorld() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);

  const scene = scenes[currentSceneIdx];
  if (scene.type === "city") {
    drawSantoDomingoScene();
  } else {
    drawHigueyScene();
  }

  const near = findNearestNpc();
  scene.npcs.forEach((npc) => {
    drawPerson(npc, npc.name[lang], near && near.id === npc.id, npc.wantsToTalk);
  });

  drawPerson(player, lang === "es" ? "Tú" : "You", false, true);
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
btnStartSide.addEventListener("click", () => enterGame(1));
btnBackMenu.addEventListener("click", returnToMenu);

btnSwitchScene.addEventListener("click", () => {
  enterGame((currentSceneIdx + 1) % scenes.length);
});

btnInteract.addEventListener("click", triggerInteract);
btnNextLine.addEventListener("click", triggerInteract);
btnCloseDlg.addEventListener("click", closeDialogue);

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