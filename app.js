/* ================= ESTADO GLOBAL ================= */
let lang = "es";
let currentSceneIdx = 0;
let activeDialogueNpc = null;
let activeDialogueStep = 0;
let riverSplashTimer = 0;

// Estado de la animación de llegada al río (13 de septiembre)
const riverDayState = {
  introStarted: false,
  introDone: false,
  introProgress: 0,
  uncleAwayTimer: 0,
  uncleGone: false,
  uncleReturned: false,
  talkedTo: {},
  unlockedActivities: false
};

// Carros en vía contraria y temporizador de 30s sin chocar en la escena final de motos
const oncomingCars = [];
let oncomingSpawnCooldown = 0;
const MOTO_SURVIVAL_SECONDS = 30;
let motoSurvivalTimer = MOTO_SURVIVAL_SECONDS;
let motoLastTickTime = 0;
let motoCrashBannerTimer = 0;

// Estado de despedida en casa de Steysy
const farewellState = {
  talkedTo: {},
  transitionedToKiko: false
};

// Sermón del Padre en la misa del domingo 20 de septiembre (ES / EN)
const MASS_SERMON_LINES = [
  {
    es: 'Queridos hermanos, hoy quiero compartir con ustedes una hermosa enseñanza que encontramos en la Palabra de Dios, en Cantares 8:7: «Las muchas aguas no podrán apagar el amor, ni lo ahogarán los ríos».',
    en: 'Dear brothers and sisters, today I want to share with you a beautiful teaching we find in the Word of God, in Song of Solomon 8:7: "Many waters cannot quench love, neither can the floods drown it."'
  },
  {
    es: "Estas palabras nos recuerdan que el amor verdadero no se demuestra únicamente en los momentos de felicidad, sino también en los tiempos de dificultad, cuando la distancia, las circunstancias o las pruebas de la vida nos exigen paciencia, comprensión y fe.",
    en: "These words remind us that true love is not shown only in moments of happiness, but also in times of difficulty, when distance, circumstances, or life's trials call for patience, understanding, and faith."
  },
  {
    es: "En una relación, amar significa aprender a esperar, saber escuchar, perdonar y comprender que no todo sucede en el momento que deseamos. El amor que viene de Dios no es impaciente ni egoísta; es bondadoso, perseverante y lleno de esperanza.",
    en: "In a relationship, to love means learning to wait, knowing how to listen, forgiving, and understanding that not everything happens at the exact moment we wish. Love that comes from God is not impatient or selfish; it is kind, persevering, and full of hope."
  },
  {
    es: "Por eso, cuando dos personas se aman sinceramente, deben recordar que las dificultades no siempre son el final de una historia, sino que pueden ser una oportunidad para fortalecer sus sentimientos, madurar juntos y confiar en los planes del Señor.",
    en: "That is why, when two people love each other sincerely, they should remember that difficulties are not always the end of a story, but can be an opportunity to strengthen their feelings, grow mature together, and trust in the Lord's plans."
  },
  {
    es: "Que Dios nos enseñe a amar con paciencia, a esperar con esperanza y a permanecer unidos en el amor, porque aquello que se construye con sinceridad, respeto y fe puede superar muchas de las pruebas que la vida nos presenta.",
    en: "May God teach us to love with patience, to wait with hope, and to remain united in love, because what is built with sincerity, respect, and faith can overcome many of the trials life brings us."
  },
  {
    es: "Amén.",
    en: "Amen."
  }
];

const MASS_SERMON_DURATIONS_FRAMES = [1200, 1200, 1200, 1200, 1200, 300];
const TOTAL_SERMON_FRAMES = MASS_SERMON_DURATIONS_FRAMES.reduce((sum, n) => sum + n, 0);

function getSermonPartAtElapsed(elapsedFrames) {
  let acc = 0;
  for (let i = 0; i < MASS_SERMON_DURATIONS_FRAMES.length; i++) {
    const dur = MASS_SERMON_DURATIONS_FRAMES[i];
    if (elapsedFrames < acc + dur || i === MASS_SERMON_DURATIONS_FRAMES.length - 1) {
      return {
        index: i,
        partRemainingFrames: Math.max(0, acc + dur - elapsedFrames)
      };
    }
    acc += dur;
  }
  return { index: MASS_SERMON_DURATIONS_FRAMES.length - 1, partRemainingFrames: 0 };
}

const massState = {
  preachingDone: false,
  preachingTimer: TOTAL_SERMON_FRAMES,
  preachingDuration: TOTAL_SERMON_FRAMES,
  talkedTo: {},
  dismissalAnimActive: false,
  dismissalTimer: 0
};

const DOMINO_WIN_QUOTE = "TU TA LOCO GANAMOS, LOS MEJORES, USTEDES SON UNOS PALOMO.";
const CHEATERS_LOSS_QUOTE = "Esos viejos son unos tramposos";

const villaState = {
  ateChicken: false,
  chickenBannerTimer: 0
};

const dominoState = {
  open: false,
  finished: false,
  mode: "kiko",
  playerTeamScore: 0,
  rivalTeamScore: 0,
  leftEnd: 4,
  rightEnd: 6,
  selectedTileIdx: 0,
  playedChain: [{ a: 4, b: 6 }],
  hand: [],
  rivalHandCount: 7,
  statusMsg: "",
  reactionLine: ""
};

const titoVillaState = {
  lostToCheaters: false,
  poolTagActive: false,
  poolTagTimer: 0,
  taggerId: "chiquito",
  tagCooldown: 0,
  swimmers: [
    { id: "you", name: "Tú", x: 430, y: 390, color: "#181c26", skin: "#d59868" },
    { id: "nammi", name: "Nammigris", x: 520, y: 375, color: "#24324d", skin: "#ffe2ce" },
    { id: "chiquito", name: "Chiquito", x: 610, y: 405, color: "#1f2937", skin: "#c48456" },
    { id: "esterling", name: "Esterling", x: 470, y: 435, color: "#1e222b", skin: "#6e442b" },
    { id: "brailing", name: "Brailing", x: 575, y: 440, color: "#283645", skin: "#5a3721" }
  ]
};

const OCT4_BON_DRIVE_SECONDS = 20;
const OCT4_HIGHWAY_BK_DRIVE_SECONDS = 20;

const oct4State = {
  phase: "rain-house",
  gaveRoses: false,
  bonDriveElapsed: 0,
  triedSeasonalFlavor: false,
  orderedBonFlavors: false,
  highwayDriveElapsed: 0,
  orderedAndAteBk9: false,
  ateKingMixOnReturn: false,
  uncleWentToCalm: false,
  uncleApproachingSteysy: false
};

const storyFlags = {
  photoTaken: false,
  carryingSuitcase: false
};

/* ================= MENSAJE DE NAMMIGRIS AL LLEGAR A CASA (ES / EN) ================= */
const HOME_CHAT_MESSAGES = [
  {
    sender: { es: "Nammigris", en: "Nammigris" },
    side: "left",
    text: {
      es: "Tengo algo que quiero preguntarte, pero me da un poco de miedo, jaja. No es nada grave, jaja, creo.",
      en: "I have something I want to ask you, but I'm a little scared, haha. It's nothing serious, haha, I think."
    }
  },
  {
    sender: { es: "Tú", en: "You" },
    side: "right",
    text: {
      es: "Dale dale. Pregunta lo que quieras.",
      en: "Go ahead, go ahead. Ask whatever you want."
    }
  },
  {
    sender: { es: "Nammigris", en: "Nammigris" },
    side: "left",
    text: {
      es: "Steysys menciono algo, creo que por accidente, pero luego me dijo que no te contara que ella me lo habia dicho, asi que, por favor, no le digas que te lo conte. No quiero que se enfade conmigo.",
      en: "Steysys mentioned something, I think by accident, but then she told me not to tell you that she had told me, so please don't tell her I told you. I don't want her to get mad at me."
    }
  },
  {
    sender: { es: "Tú", en: "You" },
    side: "right",
    text: {
      es: "Ok.",
      en: "Ok."
    }
  },
  {
    sender: { es: "Nammigris", en: "Nammigris" },
    side: "left",
    text: {
      es: 'Ella (y Esterlin, más o menos) dijeron que te gusto un poco y que tienes un "algo" por mí. Luego dijeron que no debería enviar señales contradictorias ni hacerme ilusiones si al final no iba a salir nada. Mencionaron que cuando estás en una relación, te importas mucho por la otra persona—igual que yo—y que no querían verte sufrir otra vez si yo no sentía lo mismo por ti. Así que supongo que mi pregunta es simplemente si lo que dijeron era cierto. Y lamento si esto resulta incómodo. El corazón me late muy rápido, estoy muy nervioso. Jajaja.',
      en: 'She (and Esterlin, more or less) said that I like you a little and that you have a "something" for me. Then they said I shouldn\'t send mixed signals or get my hopes up if nothing was going to come out of it in the end. They mentioned that when you\'re in a relationship, you care a lot about the other person—just like me—and they didn\'t want to see you hurt again if I didn\'t feel the same way about you. So I guess my question is simply whether what they said was true. And I\'m sorry if this is awkward. My heart is beating so fast, I\'m really nervous. Hahaha.'
    }
  },
  {
    sender: { es: "Tú", en: "You" },
    side: "right",
    text: {
      es: "Tranquila sientete en confianza me puedes contar cualquier cosa, pero no le digas a Steisy y Sterling. Es cierto que la paso heavy contigo y que en algunos puntos te me haces atractiva pero no quiero hacer que nuestro vinculo sea incomodo entre nosotros. ¿Que opinas?",
      en: "Take it easy, feel comfortable telling me anything, just don't tell Steisy and Sterling. It's true that I have a really great time with you and that at some points I find you attractive, but I don't want to make our bond awkward between us. What do you think?"
    }
  },
  {
    sender: { es: "Nammigris", en: "Nammigris" },
    side: "left",
    text: {
      es: "Bueno, la verdad es que realmente me gustas, y desde hace un tiempo. He intentado ocultarlo, pero claramente no muy bien, jaja.",
      en: "Well, the truth is I really like you, and for a little while now. I've tried to hide it, but clearly not very well, haha."
    }
  }
];

const HOME_NARRATOR_CLOSING = {
  speaker: { es: "Narrador", en: "Narrator" },
  text: {
    es: "En ese momento, Darlyng, aunque sentía nervios por lo que el futuro pudiera traer consigo, comprendió que hay sentimientos que merecen ser vividos incluso cuando el camino es incierto. Tenía miedo de las dificultades, de la distancia y de todo aquello que no podía controlar, pero había algo que sí sabía con certeza: quería a Iris, y quería descubrir junto a ella todo lo que la vida aún tenía por ofrecerles. Porque a veces, el amor no consiste en saber cómo terminará la historia, sino en encontrar a alguien con quien valga la pena escribir cada página.",
    en: "At that moment, Darlyng, even though he felt nervous about what the future might bring with it, understood that there are feelings worth living even when the path is uncertain. He was afraid of the difficulties, of the distance, and of everything he could not control, yet there was something he knew for certain: he cared for Iris, and he wanted to discover alongside her everything life still had to offer them. Because sometimes, love is not about knowing how the story will end, but finding someone with whom it is worth writing every page."
  }
};

let homeChatIndex = 0;
let homeNarratorRevealed = false;

/* ================= AUDIO REAL (.MP3) + RESPALDO SINTETIZADO AUDIBLE ================= */
const AUDIO_SOURCES = {
  yoSe: ["./audios/yo-se.mp3", "audios/yo-se.mp3", "/audios/yo-se.mp3"],
  hipHop: ["./audios/autovia-hiphop.mp3", "audios/autovia-hiphop.mp3", "/audios/autovia-hiphop.mp3"]
};

let activeAudioEl = null;
let audioBlockedByBrowser = false;
let synthCtx = null;
let synthTimer = null;
let synthStep = 0;
let activeSynthTheme = null;

function stopSynthLoop() {
  if (synthTimer) {
    clearInterval(synthTimer);
    synthTimer = null;
  }
  activeSynthTheme = null;
}

function playSynthTone(freq, duration, gainVal, type = "triangle", whenOffset = 0) {
  if (!synthCtx || freq <= 0) return;
  const startAt = synthCtx.currentTime + whenOffset;
  const osc = synthCtx.createOscillator();
  const gain = synthCtx.createGain();
  osc.type = type;
  osc.frequency.setValueAtTime(freq, startAt);

  gain.gain.setValueAtTime(0.0001, startAt);
  gain.gain.exponentialRampToValueAtTime(gainVal, startAt + 0.018);
  gain.gain.exponentialRampToValueAtTime(0.0001, startAt + duration);

  osc.connect(gain);
  gain.connect(synthCtx.destination);
  osc.start(startAt);
  osc.stop(startAt + duration + 0.02);
}

function playSynthDrumHit(isKick, gainVal = 0.09) {
  if (!synthCtx) return;
  const now = synthCtx.currentTime;
  const osc = synthCtx.createOscillator();
  const gain = synthCtx.createGain();
  if (isKick) {
    osc.type = "sine";
    osc.frequency.setValueAtTime(135, now);
    osc.frequency.exponentialRampToValueAtTime(42, now + 0.12);
    gain.gain.setValueAtTime(gainVal, now);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.14);
    osc.connect(gain);
    gain.connect(synthCtx.destination);
    osc.start(now);
    osc.stop(now + 0.15);
  } else {
    osc.type = "square";
    osc.frequency.setValueAtTime(880, now);
    osc.frequency.exponentialRampToValueAtTime(320, now + 0.045);
    gain.gain.setValueAtTime(gainVal * 0.35, now);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.05);
    osc.connect(gain);
    gain.connect(synthCtx.destination);
    osc.start(now);
    osc.stop(now + 0.055);
  }
}

function ensureSynthContext() {
  const AudioContextClass = window.AudioContext || window.webkitAudioContext;
  if (!AudioContextClass) return null;
  if (!synthCtx) {
    synthCtx = new AudioContextClass();
  }
  if (synthCtx.state === "suspended") {
    synthCtx.resume().catch(() => {});
  }
  return synthCtx;
}

function startSynthTheme(themeName) {
  stopSynthLoop();
  if (!ensureSynthContext()) return;
  activeSynthTheme = themeName;
  synthStep = 0;

  const presets = {
    bachata: {
      interval: 270,
      lead: [440.0, 523.25, 659.25, 523.25, 349.23, 440.0, 523.25, 440.0, 523.25, 659.25, 783.99, 659.25, 392.0, 493.88, 587.33, 493.88],
      bass: [110.0, 0, 164.81, 110.0, 87.31, 0, 130.81, 87.31, 130.81, 0, 196.0, 130.81, 98.0, 0, 146.83, 98.0],
      leadType: "triangle",
      kickSteps: [0, 4, 8, 12],
      snareSteps: []
    },
    "yo-se": {
      interval: 250,
      lead: [392.0, 466.16, 587.33, 523.25, 392.0, 349.23, 466.16, 587.33, 440.0, 523.25, 659.25, 587.33, 466.16, 392.0, 349.23, 392.0],
      bass: [98.0, 0, 98.0, 116.54, 87.31, 0, 87.31, 116.54, 110.0, 0, 110.0, 130.81, 116.54, 0, 98.0, 98.0],
      leadType: "sawtooth",
      kickSteps: [0, 3, 6, 8, 11, 14],
      snareSteps: [4, 12]
    },
    "hip-hop": {
      interval: 230,
      lead: [329.63, 0, 392.0, 440.0, 0, 392.0, 329.63, 293.66, 329.63, 0, 440.0, 493.88, 0, 440.0, 392.0, 329.63],
      bass: [82.41, 82.41, 0, 98.0, 73.42, 73.42, 0, 82.41, 82.41, 82.41, 0, 110.0, 98.0, 0, 82.41, 73.42],
      leadType: "triangle",
      kickSteps: [0, 2, 5, 8, 10, 13],
      snareSteps: [4, 12]
    }
  };

  const cfg = presets[themeName] || presets.bachata;

  synthTimer = setInterval(() => {
    const scene = scenes[currentSceneIdx];
    if (!scene || gameScreen.classList.contains("hidden")) {
      stopSynthLoop();
      return;
    }
    if (themeName === "bachata" && scene.type !== "kiko-villa") {
      stopSynthLoop();
      return;
    }

    ensureSynthContext();
    const idx = synthStep % cfg.lead.length;
    if (cfg.lead[idx] > 0) {
      playSynthTone(cfg.lead[idx], 0.3, themeName === "yo-se" ? 0.032 : 0.05, cfg.leadType);
    }
    if (cfg.bass[idx] > 0) {
      playSynthTone(cfg.bass[idx], 0.34, 0.075, "sine");
    }
    if (cfg.kickSteps.includes(idx)) {
      playSynthDrumHit(true, 0.11);
    }
    if (cfg.snareSteps.includes(idx)) {
      playSynthDrumHit(false, 0.08);
    }
    synthStep += 1;
  }, cfg.interval);
}

function tryPlayLocalAudioWithFallback(candidates, fallbackTheme) {
  let index = 0;

  function attemptNext() {
    if (index >= candidates.length) {
      startSynthTheme(fallbackTheme);
      return;
    }
    const src = candidates[index++];
    const el = new Audio(src);
    el.loop = true;
    el.volume = 0.85;
    activeAudioEl = el;

    el.addEventListener(
      "error",
      () => {
        if (activeAudioEl === el) {
          activeAudioEl = null;
        }
        attemptNext();
      },
      { once: true }
    );

    el.play().then(
      () => {
        audioBlockedByBrowser = false;
      },
      () => {
        audioBlockedByBrowser = true;
        startSynthTheme(fallbackTheme);
      }
    );
  }

  attemptNext();
}

function stopBachataBg() {
  stopSynthLoop();
  if (activeAudioEl) {
    try {
      activeAudioEl.pause();
      activeAudioEl.currentTime = 0;
    } catch (_) {}
    activeAudioEl = null;
  }
  audioBlockedByBrowser = false;
}

function startThemeMusic(themeName) {
  stopBachataBg();

  if (themeName === "yo-se") {
    tryPlayLocalAudioWithFallback(AUDIO_SOURCES.yoSe, "yo-se");
    return;
  }
  if (themeName === "hip-hop") {
    tryPlayLocalAudioWithFallback(AUDIO_SOURCES.hipHop, "hip-hop");
    return;
  }
  startSynthTheme("bachata");
}

function startBachataBg() {
  startThemeMusic("bachata");
}

function retryBlockedAudioOnGesture() {
  if (synthCtx && synthCtx.state === "suspended") {
    synthCtx.resume().catch(() => {});
  }
  if (activeAudioEl && activeAudioEl.paused) {
    activeAudioEl
      .play()
      .then(() => {
        audioBlockedByBrowser = false;
      })
      .catch(() => {
        if (!activeSynthTheme) {
          const scene = scenes[currentSceneIdx];
          if (scene && scene.type === "oct4-date" && oct4State.phase === "drive-to-bon") {
            startSynthTheme("yo-se");
          } else if (scene && scene.type === "oct4-date" && oct4State.phase === "drive-highway-bk") {
            startSynthTheme("hip-hop");
          }
        }
      });
  }
}

/* ================= TEXTOS DE INTERFAZ ================= */
const uiStrings = {
  es: {
    date: "7 DE SEPTIEMBRE – 25 DE NOVIEMBRE, 2026",
    title: "Nuestra Historia",
    desc: "Desde el encuentro en el edificio en Santo Domingo, cruzando la calle, jugando 0 Mata 0 y 4 en Raya en la RAV4 blanca, el parador, casa de Steysy, el día del río y motores, la noche de bachata, pollo y dominó en la villa de Kiko, la misa del domingo 20 de septiembre y nuestra cita con Helados Bon, autovía con hip hop, Burger King y regreso con Chabe, Junior, Tío y Steysy.",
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
    rideMotosBtn: "🏍️ ¡Up! Vamos en moto",
    eatChickenBtn: "🍗 Comer pollo",
    playDominoBtn: "🁫 Jugar dominó con Nammigris",
    nextSundayMassBtn: "⛪ Ir al domingo 20 de sept (Misa) →",
    endMassPatioBtn: "🍪 Finalizar misa · Patio (Galletas y Leche con Chocolate) →",
    goTitoVillaBtn: "🏡 Ir a la Villa de Tito →",
    playTitoDominoBtn: "🁫 Jugar dominó (Tú + Chiquito vs Tramposos 1 y 2)",
    poolTagBtn: "🏊 Piscina · Jugar al topado",
    goHomeChatBtn: "🏠 Ir a casa y ver mensaje de Nammigris →",
    goOct4DateBtn: "🍨 Ir a la salida de Helados Bon, Autovía y Burger King →",
    oct4FetchCrvRosesBtn: "🚗 Ir a Helados Bon (mín. 20s · Yo sé - Yan Block y Torres)",
    oct4AskFlavorsBtn: "🍨 Decir que sí al sabor de temporada y pedir nuestros sabores",
    oct4ChooseBonBtn: "⬆️ Subir a la segunda y última planta · Comer frente a frente",
    oct4HighwayBkBtn: "🎶 Salir y dar vuelta en la autovía con hip hop (mín. 20s)",
    oct4EatBk9Btn: "🍔 Entrar a Burger King · 2 #9 y 1 King Mix de Oreo · Comer los #9",
    oct4ReturnLateBtn: "🌙 Camino de regreso (King Mix de Oreo) · Llegar con Chabe, Junior, Tío y Steysy",
    oct4UncleCalmBtn: "🗣️ Tío se acerca a Steysy y le dice que se calme · Nammigris juega con Junior",
    tip: "WASD / Flechas para moverte · E para interactuar",
    noOneNear: "Camina cerca de alguien para interactuar."
  },
  en: {
    date: "SEPTEMBER 7 – NOVEMBER 25, 2026",
    title: "Our Story",
    desc: "From meeting inside the building in Santo Domingo, crossing the street, playing Tic-Tac-Toe & Connect 4 in the white RAV4, the parador, Steysy's house, the river & bikes day, the night of bachata, chicken & dominoes at Kiko's villa, Sunday Mass on September 20, and our outing with Helados Bon, highway hip hop, Burger King, and returning with Chabe, Junior, Uncle & Steysy.",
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
    rideMotosBtn: "🏍️ Up! Ride the bikes",
    eatChickenBtn: "🍗 Eat chicken",
    playDominoBtn: "🁫 Play dominoes with Nammigris",
    nextSundayMassBtn: "⛪ Go to Sunday Sept 20 (Mass) →",
    endMassPatioBtn: "🍪 End Mass · Yard (Cookies & Chocolate Milk) →",
    goTitoVillaBtn: "🏡 Go to Tito's Villa →",
    playTitoDominoBtn: "🁫 Play dominoes (You + Chiquito vs Cheaters 1 & 2)",
    poolTagBtn: "🏊 Pool · Play tag",
    goHomeChatBtn: "🏠 Go home & read Nammigris's message →",
    goOct4DateBtn: "🍨 Go to Helados Bon, Highway & Burger King outing →",
    oct4FetchCrvRosesBtn: "🚗 Head to Helados Bon (min. 20s · Yo sé - Yan Block & Torres)",
    oct4AskFlavorsBtn: "🍨 Say yes to seasonal flavor & order our usual flavors",
    oct4ChooseBonBtn: "⬆️ Go to second & top floor · Eat face-to-face",
    oct4HighwayBkBtn: "🎶 Leave & loop highway with hip hop (min. 20s)",
    oct4EatBk9Btn: "🍔 Enter Burger King · 2 #9s & 1 Oreo King Mix · Eat the #9s",
    oct4ReturnLateBtn: "🌙 Ride home (Oreo King Mix) · Arrive with Chabe, Junior, Uncle & Steysy",
    oct4UncleCalmBtn: "🗣️ Uncle walks up to Steysy to calm her · Nammigris plays with Junior",
    tip: "WASD / Arrows to move · E to interact",
    noOneNear: "Walk closer to someone to interact."
  }
};

/* ================= ESCENAS ================= */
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
        childScale: 0.72,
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
    id: "river-day-sept13",
    title: {
      es: "6. 13 de septiembre · Llegada al río, jipeta y motores en familia",
      en: "6. September 13 · River Arrival, SUV & Family Bikes"
    },
    type: "river-day",
    hasTraffic: false,
    npcs: [
      {
        id: "tio-river",
        name: { es: "Tío", en: "Uncle" },
        x: 215,
        y: 392,
        skin: "#9c633b",
        hair: "#27272a",
        shirt: "#334155",
        wantsToTalk: true,
        moodLabel: { es: "Dueño de la jipeta", en: "SUV driver" },
        dialogue: {
          es: [
            "Tun tun tun tun tun... Me voy un rato a buscar arena y regreso ahorita.",
            "¡Vámonos pues, que ya terminamos por aquí!"
          ],
          en: [
            "Tun tun tun tun tun... I'm heading out briefly to get sand and coming right back.",
            "Let's go then, we're all set here!"
          ]
        }
      },
      {
        id: "chabe-river",
        name: { es: "Chabe", en: "Chabe" },
        x: 300,
        y: 392,
        skin: "#a86c43",
        hair: "#1f1916",
        shirt: "#4c2a3c",
        wantsToTalk: true,
        moodLabel: { es: "Esposa del tío · Se queda con ustedes", en: "Uncle's wife · Staying with you" },
        dialogue: {
          es: ["Yo me quedo aquí con ustedes y con mi niño disfrutando del día."],
          en: ["I'm staying right here with you and my little boy enjoying the day."]
        }
      },
      {
        id: "junior-3yo",
        name: { es: "Junior (3 años)", en: "Junior (3 yrs)" },
        x: 365,
        y: 420,
        skin: "#8a5432",
        hair: "#18181b",
        shirt: "#1d4ed8",
        isChild: true,
        childScale: 0.48,
        wantsToTalk: false,
        moodLabel: { es: "3 años · Muy pequeño, no habla", en: "3 years old · Too little, doesn't speak" },
        refusal: {
          es: "(Junior tiene solo 3 años y es más pequeño que Brailing; no habla todavía y mira todo tranquilo junto a Chabe).",
          en: "(Junior is only 3 years old and smaller than Brailing; he doesn't speak yet and watches calmly next to Chabe)."
        },
        dialogue: { es: [""], en: [""] }
      },
      {
        id: "nammi-iri-river",
        name: { es: "Iri (Nammigris)", en: "Iri (Nammigris)" },
        x: 455,
        y: 390,
        skin: "#ffe2ce",
        hair: "#e5be53",
        shirt: "#24324d",
        hasBlackBackpack: true,
        wantsToTalk: true,
        moodLabel: { es: "Entiende un poquito más español", en: "Understands a little more Spanish" },
        dialogue: {
          es: ["Sí... entiendo un poquito. Vamos en moto, ¡qué chévere!"],
          en: ["Yes... I understand a little. Let's go on the bikes, so cool!"]
        }
      },
      {
        id: "steysy-river",
        name: { es: "Steysy", en: "Steysy" },
        x: 545,
        y: 392,
        skin: "#d49e76",
        hair: "#2c1f18",
        shirt: "#3b2336",
        wantsToTalk: true,
        moodLabel: { es: "En el río", en: "At the river" },
        dialogue: {
          es: ["¡Qué chévere haber adelantado a la jipeta en las motos! El río está buenísimo."],
          en: ["So cool passing the SUV on the bikes! The river is awesome."]
        }
      },
      {
        id: "esterling-river",
        name: { es: "Esterling", en: "Esterling" },
        x: 635,
        y: 392,
        skin: "#6e442b",
        hair: "#1c1918",
        shirt: "#1e222b",
        wantsToTalk: true,
        moodLabel: { es: "En el río y los motores", en: "At the river & bikes" },
        dialogue: {
          es: ["¡Duro ese rebase en las motos! Después de un buen baño nos damos la vuelta en motor."],
          en: ["Sick overtake on the bikes! After a good swim we'll take a ride on the bikes."]
        }
      },
      {
        id: "brailing-7yo",
        name: { es: "Brailing (7 años)", en: "Brailing (7 yrs)" },
        x: 725,
        y: 414,
        skin: "#5a3721",
        hair: "#18181b",
        shirt: "#283645",
        isChild: true,
        childScale: 0.72,
        paceMinX: 690,
        paceMaxX: 775,
        paceSpeed: 1.35,
        wantsToTalk: true,
        moodLabel: { es: "7 años · Sí habla", en: "7 years old · Can speak" },
        dialogue: {
          es: ["¡Mira el agua y los motores! ¡Yo quiero ver cuando corran duro!"],
          en: ["Look at the water and the bikes! I wanna see you ride fast!"]
        }
      },
      {
        id: "chiquito-river",
        name: { es: "Chiquito (Moto Negra)", en: "Chiquito (Black Bike)" },
        x: 815,
        y: 394,
        skin: "#c48456",
        hair: "#1e1b18",
        shirt: "#1f2937",
        wantsToTalk: true,
        moodLabel: { es: "Moto negra", en: "Black bike" },
        dialogue: {
          es: ["¡Up! En la moto negra rebasamos la jipeta de una vez. Cuando quieras le damos al agua o a los motores."],
          en: ["Up! On the black bike we passed the SUV right away. Whenever you're ready, let's hit the water or the bikes."]
        }
      },
      {
        id: "ian-river",
        name: { es: "Ian (Moto Azul)", en: "Ian (Blue Bike)" },
        x: 895,
        y: 394,
        skin: "#c98b5b",
        hair: "#231f1e",
        shirt: "#172554",
        wantsToTalk: true,
        moodLabel: { es: "Moto azul · Levantó goma al rebasar", en: "Blue bike · Popped a wheelie passing" },
        dialogue: {
          es: ["¡Levanté la goma adelante en la moto azul al rebasar! Listo para dar vuelta cuando tú digas."],
          en: ["I popped a front wheelie on the blue bike passing! Ready to ride whenever you say."]
        }
      }
    ]
  },
  {
    id: "moto-ride-run",
    title: {
      es: "7. ¡Up! En moto (30s sin chocar) — Tú + Nammigris (Verde), Ian + Steysy (Azul), Chiquito + Esterling (Negra)",
      en: "7. Up! On Bikes (30s No Crash) — You + Nammigris (Green), Ian + Steysy (Blue), Chiquito + Esterling (Black)"
    },
    type: "moto-run",
    hasTraffic: false,
    npcs: []
  },
  {
    id: "steysy-farewell-note",
    title: {
      es: "8. Casa de Steysy · Nos vemos luego rumbo a la villa de Kiko",
      en: "8. Steysy's House · See You Later Heading to Kiko's Villa"
    },
    type: "steysy-farewell",
    hasTraffic: false,
    npcs: [
      {
        id: "nammi-farewell",
        name: { es: "Nammigris", en: "Nammigris" },
        x: 360,
        y: 392,
        skin: "#ffe2ce",
        hair: "#e5be53",
        shirt: "#24324d",
        hasBlackBackpack: true,
        wantsToTalk: false,
        moodLabel: { es: "No habla · Contigo en casa de Steysy", en: "Doesn't speak · With you at Steysy's house" },
        refusal: {
          es: "(Nammigris no habla; está ahí contigo despidiéndose rápido para ir a la villa de Kiko).",
          en: "(Nammigris doesn't speak; she stays right there saying goodbye to head to Kiko's villa)."
        },
        dialogue: { es: [""], en: [""] }
      },
      {
        id: "steysy-farewell",
        name: { es: "Steysy", en: "Steysy" },
        x: 470,
        y: 392,
        skin: "#d49e76",
        hair: "#2c1f18",
        shirt: "#3b2336",
        wantsToTalk: true,
        moodLabel: { es: "Despidiéndose", en: "Saying goodbye" },
        dialogue: {
          es: ["¡Nos vemos luego! Cuídense mucho y disfruten en la villa de Kiko."],
          en: ["See you later! Take good care and enjoy at Kiko's villa."]
        }
      },
      {
        id: "esterling-farewell",
        name: { es: "Esterling", en: "Esterling" },
        x: 575,
        y: 392,
        skin: "#6e442b",
        hair: "#1c1918",
        shirt: "#1e222b",
        wantsToTalk: true,
        moodLabel: { es: "Despidiéndose", en: "Saying goodbye" },
        dialogue: {
          es: ["¡Nos vemos luego, bro! Ahí nos vemos en la villa para el pollo y el dominó."],
          en: ["See you later, bro! See you at the villa for chicken and dominoes."]
        }
      },
      {
        id: "brailing-farewell",
        name: { es: "Brailing", en: "Brailing" },
        x: 675,
        y: 414,
        skin: "#5a3721",
        hair: "#18181b",
        shirt: "#283645",
        isChild: true,
        childScale: 0.72,
        wantsToTalk: true,
        moodLabel: { es: "7 años · Despidiéndose", en: "7 years old · Saying goodbye" },
        dialogue: {
          es: ["¡Nos vemos luego, Darlyng!"],
          en: ["See you later, Darlyng!"]
        }
      },
      {
        id: "chiquito-farewell",
        name: { es: "Chiquito", en: "Chiquito" },
        x: 780,
        y: 394,
        skin: "#c48456",
        hair: "#1e1b18",
        shirt: "#1f2937",
        wantsToTalk: true,
        moodLabel: { es: "Despidiéndose", en: "Saying goodbye" },
        dialogue: {
          es: ["¡Nos vemos luego! En la villa nos sentamos a jugar dominó."],
          en: ["See you later! At the villa we'll sit down to play dominoes."]
        }
      },
      {
        id: "ian-farewell",
        name: { es: "Ian", en: "Ian" },
        x: 875,
        y: 394,
        skin: "#c98b5b",
        hair: "#231f1e",
        shirt: "#172554",
        wantsToTalk: true,
        moodLabel: { es: "Despidiéndose", en: "Saying goodbye" },
        dialogue: {
          es: ["¡Nos vemos luego! Buena vuelta."],
          en: ["See you later! Good ride."]
        }
      }
    ]
  },
  {
    id: "kiko-villa-night",
    title: {
      es: "9. Villa de Kiko (Madera, Luces y Bachata) · Pollo y Dominó con Nammigris",
      en: "9. Kiko's Wooden Villa (Lights & Bachata) · Chicken & Dominoes with Nammigris"
    },
    type: "kiko-villa",
    hasTraffic: false,
    npcs: [
      {
        id: "kiko-night",
        name: { es: "Kiko", en: "Kiko" },
        x: 480,
        y: 332,
        skin: "#d59868",
        hair: null,
        hasBlackBeard: true,
        tallScale: 1.12,
        shirt: "#0f766e",
        wantsToTalk: true,
        moodLabel: { es: "Sentado · Muy alto, calvo con barba negra", en: "Seated · Very tall, bald with black beard" },
        dialogue: {
          es: [
            "¡Llegaron a la villa! Siéntense todos alrededor de la mesa con esta bachata de fondo; comemos pollo y después solo con Nammigris juegas dominó."
          ],
          en: [
            "Welcome to the villa! Sit around the table with this bachata playing; we eat chicken and then only with Nammigris do you play dominoes."
          ]
        }
      },
      {
        id: "tio-night",
        name: { es: "Tío", en: "Uncle" },
        x: 345,
        y: 356,
        skin: "#9c633b",
        hair: "#27272a",
        shirt: "#334155",
        wantsToTalk: true,
        moodLabel: { es: "Sentado en la mesa", en: "Seated at the table" },
        dialogue: {
          es: ["Ese pollo está bien bueno. Coman tranquilos con esta bachata suave."],
          en: ["That chicken is real good. Eat calmly with this smooth bachata."]
        }
      },
      {
        id: "chabe-night",
        name: { es: "Chabe", en: "Chabe" },
        x: 615,
        y: 356,
        skin: "#a86c43",
        hair: "#1f1916",
        shirt: "#4c2a3c",
        wantsToTalk: true,
        moodLabel: { es: "Sentada en la mesa", en: "Seated at the table" },
        dialogue: {
          es: ["Qué linda noche aquí en la villa con estas luces bonitas comiendo pollo en familia."],
          en: ["Such a nice night here at the villa with these pretty lights eating chicken together."]
        }
      },
      {
        id: "brailing-night",
        name: { es: "Brailing", en: "Brailing" },
        x: 285,
        y: 416,
        skin: "#5a3721",
        hair: "#18181b",
        shirt: "#283645",
        isChild: true,
        childScale: 0.72,
        wantsToTalk: true,
        moodLabel: { es: "7 años · Sentado comiendo pollo", en: "7 years old · Seated eating chicken" },
        dialogue: {
          es: ["¡Darlyng, el pollo está rico! ¡Después quiero ver cuando juegues dominó con Nammigris!"],
          en: ["Darlyng, the chicken is tasty! Later I wanna watch when you play dominoes with Nammigris!"]
        }
      },
      {
        id: "mom-night",
        name: { es: "Madre", en: "Mom" },
        x: 675,
        y: 410,
        skin: "#c98b5b",
        hair: "#5c3822",
        shirt: "#253149",
        wantsToTalk: true,
        moodLabel: { es: "Sentada en la mesa", en: "Seated at the table" },
        dialogue: {
          es: ["Coman bien primero y luego jueguen su partida de dominó tranquilos."],
          en: ["Eat well first and then play your dominoes game calmly."]
        }
      },
      {
        id: "dad-night",
        name: { es: "Padre", en: "Dad" },
        x: 645,
        y: 468,
        skin: "#c98b5b",
        hair: "#2c2520",
        shirt: "#f8fafc",
        shirtOutline: "#cbd5e1",
        wantsToTalk: true,
        moodLabel: { es: "Sentado · Polo blanco", en: "Seated · White polo" },
        dialogue: {
          es: ["Buen provecho con el pollo; a ver cómo les va en la mesa de dominó."],
          en: ["Enjoy the chicken; let's see how you do at the dominoes table."]
        }
      },
      {
        id: "nammi-night",
        name: { es: "Nammigris", en: "Nammigris" },
        x: 545,
        y: 484,
        skin: "#ffe2ce",
        hair: "#e5be53",
        shirt: "#24324d",
        hasBlackBackpack: false,
        wantsToTalk: true,
        moodLabel: { es: "Sentada contigo · Sin mochila", en: "Seated with you · No backpack" },
        dialogue: {
          es: ["¡Qué rico el pollo! Sí, jugamos dominó juntos contra Esterling y Chiquito."],
          en: ["So good the chicken! Yes, let's play dominoes together against Esterling and Chiquito."]
        }
      },
      {
        id: "esterling-night",
        name: { es: "Esterling", en: "Esterling" },
        x: 325,
        y: 468,
        skin: "#6e442b",
        hair: "#1c1918",
        shirt: "#1e222b",
        wantsToTalk: true,
        moodLabel: { es: "Sentado · Pareja con Chiquito", en: "Seated · Partner with Chiquito" },
        dialogue: {
          es: ["Primero metámosle al pollo, que después cuando invites a Nammigris al dominó Chiquito y yo les vamos a dar duro."],
          en: ["Let's hit the chicken first, because when you invite Nammigris to dominoes Chiquito and I are going to give you a tough game."]
        }
      },
      {
        id: "chiquito-night",
        name: { es: "Chiquito", en: "Chiquito" },
        x: 275,
        y: 386,
        skin: "#c48456",
        hair: "#1e1b18",
        shirt: "#1f2937",
        wantsToTalk: true,
        moodLabel: { es: "Sentado · Pareja con Esterling", en: "Seated · Partner with Esterling" },
        dialogue: {
          es: ["¡Ya tú sabes! Comemos pollo y nos sentamos Esterling y yo contra ti y Nammigris."],
          en: ["You already know! We eat chicken and Esterling and I sit down against you and Nammigris."]
        }
      }
    ]
  },
  {
    id: "sunday-mass-sept20",
    title: {
      es: "10. Domingo 20 de septiembre, 2026 · La Misa (Familia izq · Gente der)",
      en: "10. Sunday, September 20, 2026 · Mass (Family Left · Others Right)"
    },
    type: "church-mass",
    hasTraffic: false,
    npcs: [
      {
        id: "mom-church",
        name: { es: "Madre", en: "Mom" },
        x: 135,
        y: 365,
        skin: "#c98b5b",
        hair: "#5c3822",
        shirt: "#253149",
        wantsToTalk: true,
        moodLabel: { es: "Familia · Izquierda", en: "Family · Left" },
        dialogue: {
          es: ["Estamos aquí todos en la misa de este domingo 20 de septiembre."],
          en: ["We're all here at Mass this Sunday, September 20."]
        }
      },
      {
        id: "nammi-church",
        name: { es: "Nammigris", en: "Nammigris" },
        x: 215,
        y: 365,
        skin: "#ffe2ce",
        hair: "#e5be53",
        shirt: "#24324d",
        hasBlackBackpack: false,
        wantsToTalk: true,
        moodLabel: { es: "Familia · Izquierda", en: "Family · Left" },
        dialogue: {
          es: ["Yo no entiendo nada"],
          en: ["Yo no entiendo nada"]
        }
      },
      {
        id: "steysy-church",
        name: { es: "Steysy", en: "Steysy" },
        x: 295,
        y: 365,
        skin: "#d49e76",
        hair: "#2c1f18",
        shirt: "#3b2336",
        wantsToTalk: true,
        moodLabel: { es: "Familia · Izquierda", en: "Family · Left" },
        dialogue: {
          es: ["Este Padre si habla"],
          en: ["Este Padre si habla"]
        }
      },
      {
        id: "esterling-church",
        name: { es: "Esterling", en: "Esterling" },
        x: 375,
        y: 365,
        skin: "#6e442b",
        hair: "#1c1918",
        shirt: "#1e222b",
        wantsToTalk: true,
        moodLabel: { es: "Familia · Izquierda", en: "Family · Left" },
        dialogue: {
          es: ["Brailing has silencio"],
          en: ["Brailing has silencio"]
        }
      },
      {
        id: "brailing-church",
        name: { es: "Brailing", en: "Brailing" },
        x: 435,
        y: 382,
        skin: "#5a3721",
        hair: "#18181b",
        shirt: "#283645",
        isChild: true,
        childScale: 0.72,
        wantsToTalk: true,
        moodLabel: { es: "7 años · Familia izquierda", en: "7 years old · Family left" },
        dialogue: {
          es: ["¡Darlyng, estamos en la iglesia blanca!"],
          en: ["Darlyng, we're in the white church!"]
        }
      },
      {
        id: "tio-church",
        name: { es: "Tío", en: "Uncle" },
        x: 135,
        y: 448,
        skin: "#9c633b",
        hair: "#27272a",
        shirt: "#334155",
        wantsToTalk: true,
        moodLabel: { es: "Familia · Izquierda", en: "Family · Left" },
        dialogue: {
          es: ["silencio"],
          en: ["silencio"]
        }
      },
      {
        id: "chabe-church",
        name: { es: "Chabe", en: "Chabe" },
        x: 215,
        y: 448,
        skin: "#a86c43",
        hair: "#1f1916",
        shirt: "#4c2a3c",
        wantsToTalk: true,
        moodLabel: { es: "Familia · Izquierda", en: "Family · Left" },
        dialogue: {
          es: ["Dormida zzzzzzzz"],
          en: ["Dormida zzzzzzzz"]
        }
      },
      {
        id: "junior-church",
        name: { es: "Junior (3 años)", en: "Junior (3 yrs)" },
        x: 285,
        y: 468,
        skin: "#8a5432",
        hair: "#18181b",
        shirt: "#1d4ed8",
        isChild: true,
        childScale: 0.48,
        wantsToTalk: false,
        moodLabel: { es: "3 años · Familia izquierda", en: "3 years old · Family left" },
        refusal: {
          es: "(Junior tiene 3 años y está sentadito tranquilo junto a Chabe a la izquierda).",
          en: "(Junior is 3 years old and sits quietly next to Chabe on the left)."
        },
        dialogue: { es: [""], en: [""] }
      },
      {
        id: "chiquito-church",
        name: { es: "Chiquito", en: "Chiquito" },
        x: 375,
        y: 448,
        skin: "#c48456",
        hair: "#1e1b18",
        shirt: "#1f2937",
        wantsToTalk: true,
        moodLabel: { es: "Familia · Izquierda", en: "Family · Left" },
        dialogue: {
          es: ["Diache pai que aburrido"],
          en: ["Diache pai que aburrido"]
        }
      },
      {
        id: "elder-lady-1",
        name: { es: "Sra. de edad", en: "Elderly Lady" },
        x: 565,
        y: 365,
        skin: "#d8b49c",
        hair: "#e2e8f0",
        shirt: "#6b21a8",
        wantsToTalk: true,
        moodLabel: { es: "Señora de edad · Derecha", en: "Elderly lady · Right" },
        dialogue: {
          es: ["Qué bonita palabra está dando el Padre hoy."],
          en: ["What a lovely message the priest is giving today."]
        }
      },
      {
        id: "elder-man-1",
        name: { es: "Señor", en: "Elderly Man" },
        x: 655,
        y: 365,
        skin: "#8d5836",
        hair: "#cbd5e1",
        shirt: "#374151",
        wantsToTalk: true,
        moodLabel: { es: "Señor · Derecha", en: "Man · Right" },
        dialogue: {
          es: ["Amén, hermano, bendiciones en este domingo."],
          en: ["Amen, brother, blessings on this Sunday."]
        }
      },
      {
        id: "young-person-1",
        name: { es: "Joven", en: "Young Person" },
        x: 745,
        y: 365,
        skin: "#c48456",
        hair: "#18181b",
        shirt: "#0284c7",
        wantsToTalk: true,
        moodLabel: { es: "Joven · Derecha", en: "Young person · Right" },
        dialogue: {
          es: ["Buenos días, qué tal el domingo por aquí."],
          en: ["Good morning, how's Sunday going here."]
        }
      },
      {
        id: "elder-lady-2",
        name: { es: "Doña de edad", en: "Elderly Woman" },
        x: 565,
        y: 448,
        skin: "#b67b56",
        hair: "#f1f5f9",
        shirt: "#be185d",
        wantsToTalk: true,
        moodLabel: { es: "Señora de edad · Derecha", en: "Elderly woman · Right" },
        dialogue: {
          es: ["Que Dios los acompañe siempre."],
          en: ["May God be with you always."]
        }
      },
      {
        id: "young-person-2",
        name: { es: "Joven", en: "Young Person" },
        x: 655,
        y: 448,
        skin: "#d59868",
        hair: "#27272a",
        shirt: "#059669",
        wantsToTalk: true,
        moodLabel: { es: "Joven · Derecha", en: "Young person · Right" },
        dialogue: {
          es: ["Tranquilo aquí escuchando la misa."],
          en: ["Chilling here listening to Mass."]
        }
      },
      {
        id: "elder-man-2",
        name: { es: "Caballero", en: "Gentleman" },
        x: 745,
        y: 448,
        skin: "#6e442b",
        hair: "#94a3b8",
        shirt: "#1e3a8a",
        wantsToTalk: true,
        moodLabel: { es: "Señor · Derecha", en: "Man · Right" },
        dialogue: {
          es: ["Buen domingo para todos."],
          en: ["Good Sunday to everyone."]
        }
      }
    ]
  },
  {
    id: "patio-cookies-tito-invite",
    title: {
      es: "11. El Patio · Galletas con Leche con Chocolate e Invitación a la Villa de Tito",
      en: "11. The Yard · Cookies & Chocolate Milk + Invitation to Tito's Villa"
    },
    type: "patio-tito-invite",
    hasTraffic: false,
    npcs: [
      {
        id: "tio-patio",
        name: { es: "Tío", en: "Uncle" },
        x: 390,
        y: 392,
        skin: "#9c633b",
        hair: "#27272a",
        shirt: "#334155",
        wantsToTalk: true,
        moodLabel: { es: "Hablando de Tito", en: "Talking about Tito" },
        dialogue: {
          es: [
            "Coman galletas con leche con chocolate aquí en el patio. Mi amigo Tito nos invitó a su villa para pasar el rato."
          ],
          en: [
            "Eat cookies with chocolate milk here in the yard. My friend Tito invited us to his villa to hang out."
          ]
        }
      },
      {
        id: "nammi-patio",
        name: { es: "Nammigris", en: "Nammigris" },
        x: 510,
        y: 392,
        skin: "#ffe2ce",
        hair: "#e5be53",
        shirt: "#24324d",
        hasBlackBackpack: false,
        wantsToTalk: true,
        moodLabel: { es: "Galletas y leche con chocolate", en: "Cookies & chocolate milk" },
        dialogue: {
          es: ["Las galletas con leche con chocolate están súper ricas. ¿Vamos a la villa de Tito?"],
          en: ["The cookies with chocolate milk are super tasty. Shall we go to Tito's villa?"]
        }
      },
      {
        id: "chiquito-patio",
        name: { es: "Chiquito", en: "Chiquito" },
        x: 630,
        y: 394,
        skin: "#c48456",
        hair: "#1e1b18",
        shirt: "#1f2937",
        wantsToTalk: true,
        moodLabel: { es: "Listo para el dominó", en: "Ready for dominoes" },
        dialogue: {
          es: ["¡Duro! En la villa de Tito armamos dominó de una vez."],
          en: ["Let's go! At Tito's villa we'll set up dominoes right away."]
        }
      }
    ]
  },
  {
    id: "tito-villa-pool-chat",
    title: {
      es: "12. Villa de Tito · Casa de Madera, Flores y Árboles · Dominó vs. Tramposos · Piscina · Chat",
      en: "12. Tito's Villa · Wooden House, Flowers & Trees · Dominoes vs. Cheaters · Pool · Chat"
    },
    type: "tito-villa",
    hasTraffic: false,
    npcs: [
      {
        id: "tito-host",
        name: { es: "Tito", en: "Tito" },
        x: 215,
        y: 365,
        skin: "#b57649",
        hair: "#27272a",
        shirt: "#0e7490",
        wantsToTalk: true,
        moodLabel: { es: "Amigo del tío · Dueño de la villa", en: "Uncle's friend · Villa host" },
        dialogue: {
          es: ["¡Bienvenidos a mi villa! Tienen la mesa de dominó, la piscina y el patio con flores listo."],
          en: ["Welcome to my villa! The dominoes table, the pool, and the flowery yard are ready for you."]
        }
      },
      {
        id: "cheater-1",
        name: { es: "Tramposo 1", en: "Cheater 1" },
        x: 300,
        y: 365,
        skin: "#8d5836",
        hair: "#cbd5e1",
        shirt: "#374151",
        wantsToTalk: true,
        moodLabel: { es: "Señor de edad · Rival en dominó", en: "Elderly man · Dominoes rival" },
        dialogue: {
          es: ["Aquí en la mesa del dominó nosotros sabemos lo que hacemos."],
          en: ["Right here at the dominoes table we know what we're doing."]
        }
      },
      {
        id: "cheater-2",
        name: { es: "Tramposo 2", en: "Cheater 2" },
        x: 380,
        y: 365,
        skin: "#7c4a2b",
        hair: "#e2e8f0",
        shirt: "#4b5563",
        wantsToTalk: true,
        moodLabel: { es: "Señor de edad · Rival en dominó", en: "Elderly man · Dominoes rival" },
        dialogue: {
          es: ["A ver si aguantan el ritmo de nosotros dos."],
          en: ["Let's see if you can keep up with the two of us."]
        }
      },
      {
        id: "chiquito-tito",
        name: { es: "Chiquito", en: "Chiquito" },
        x: 155,
        y: 425,
        skin: "#c48456",
        hair: "#1e1b18",
        shirt: "#1f2937",
        wantsToTalk: true,
        moodLabel: { es: "Tu pareja de dominó", en: "Your dominoes partner" },
        dialogue: {
          es: ["¡Vamos arriba, bro! Juguemos dominó contra Tramposo 1 y Tramposo 2."],
          en: ["Let's go, bro! Let's play dominoes against Cheater 1 and Cheater 2."]
        }
      },
      {
        id: "nammi-tito",
        name: { es: "Nammigris", en: "Nammigris" },
        x: 245,
        y: 448,
        skin: "#ffe2ce",
        hair: "#e5be53",
        shirt: "#24324d",
        wantsToTalk: true,
        moodLabel: { es: "En la villa de Tito", en: "At Tito's villa" },
        dialogue: {
          es: ["¡Qué bonita está la villa con las flores y la casa de madera!"],
          en: ["How pretty the villa is with the flowers and the wooden house!"]
        }
      },
      {
        id: "mom-tito",
        name: { es: "Madre", en: "Mom" },
        x: 335,
        y: 452,
        skin: "#c98b5b",
        hair: "#5c3822",
        shirt: "#253149",
        wantsToTalk: true,
        moodLabel: { es: "En la villa de Tito", en: "At Tito's villa" },
        dialogue: {
          es: ["Qué agradable ambiente aquí con tantas plantas y flores."],
          en: ["Such a pleasant vibe here with so many plants and flowers."]
        }
      },
      {
        id: "dad-tito",
        name: { es: "Padre", en: "Dad" },
        x: 410,
        y: 452,
        skin: "#c98b5b",
        hair: "#2c2520",
        shirt: "#f8fafc",
        shirtOutline: "#cbd5e1",
        wantsToTalk: true,
        moodLabel: { es: "Polo blanco · En la villa", en: "White polo · At the villa" },
        dialogue: {
          es: ["Buen lugar nos invitó Tito a pasar el domingo."],
          en: ["Nice place Tito invited us to spend Sunday."]
        }
      },
      {
        id: "steysy-tito",
        name: { es: "Steysy", en: "Steysy" },
        x: 495,
        y: 342,
        skin: "#d49e76",
        hair: "#2c1f18",
        shirt: "#3b2336",
        wantsToTalk: true,
        moodLabel: { es: "Cerca de la piscina", en: "Near the pool" },
        dialogue: {
          es: ["¡La piscina y el patio se ven súper alegres!"],
          en: ["The pool and yard look super lively!"]
        }
      },
      {
        id: "esterling-tito",
        name: { es: "Esterling", en: "Esterling" },
        x: 585,
        y: 342,
        skin: "#6e442b",
        hair: "#1c1918",
        shirt: "#1e222b",
        wantsToTalk: true,
        moodLabel: { es: "Cerca de la piscina", en: "Near the pool" },
        dialogue: {
          es: ["A ver cómo salen de esa mesa de dominó con Tramposo 1 y Tramposo 2."],
          en: ["Let's see how you do at that dominoes table with Cheater 1 and Cheater 2."]
        }
      }
    ]
  },
  {
    id: "oct4-first-date",
    title: {
      es: "13. Lluvia → Helados Bon (Yo sé · 20s) → 2da Planta → Autovía (Hip Hop · 20s) → Burger King → Regreso",
      en: "13. Rain → Helados Bon (Yo sé · 20s) → 2nd Floor → Highway (Hip Hop · 20s) → Burger King → Return"
    },
    type: "oct4-date",
    hasTraffic: false,
    npcs: [
      {
        id: "nammi-oct4",
        name: { es: "Nammigris", en: "Nammigris" },
        x: 470,
        y: 392,
        skin: "#ffe2ce",
        hair: "#e5be53",
        shirt: "#24324d",
        hasBlackBackpack: false,
        wantsToTalk: true,
        moodLabel: { es: "Juntos en la salida", en: "Together on the outing" },
        dialogue: {
          es: ["¿Ya te quieres ir?"],
          en: ["Do you want to leave already?"]
        }
      },
      {
        id: "clerk-oct4",
        name: { es: "Empleado de Helados Bon", en: "Helados Bon Staff" },
        x: 635,
        y: 392,
        skin: "#c98b5b",
        hair: "#2c1f18",
        shirt: "#facc15",
        hidden: true,
        wantsToTalk: true,
        moodLabel: { es: "En el local", en: "Inside the shop" },
        dialogue: {
          es: ["¡Buenas! ¿Quieren probar el sabor de temporada?"],
          en: ["Welcome! Would you like to try the seasonal flavor?"]
        }
      },
      {
        id: "steysy-oct4",
        name: { es: "Steysy", en: "Steysy" },
        x: 235,
        y: 382,
        skin: "#d49e76",
        hair: "#2c1f18",
        shirt: "#3b2336",
        hidden: true,
        wantsToTalk: true,
        moodLabel: { es: "En casa · Tío la tranquiliza", en: "At home · Uncle calms her down" },
        dialogue: {
          es: ["Ya me voy tranquilizando un poco más mientras hablamos con Tío."],
          en: ["I'm calming down a bit more while talking with Uncle."]
        }
      },
      {
        id: "tio-oct4",
        name: { es: "Tío", en: "Uncle" },
        x: 345,
        y: 382,
        skin: "#9c633b",
        hair: "#27272a",
        shirt: "#334155",
        hidden: true,
        wantsToTalk: true,
        moodLabel: { es: "Acercándose a Steysy", en: "Walking up to Steysy" },
        dialogue: {
          es: ["¿Qué es lo que pasa Steysy? Solo cálmate y deja esa ira."],
          en: ["What's going on Steysy? Just calm down and let go of that anger."]
        }
      },
      {
        id: "chabe-oct4",
        name: { es: "Chabe", en: "Chabe" },
        x: 685,
        y: 392,
        skin: "#a86c43",
        hair: "#1f1916",
        shirt: "#4c2a3c",
        hidden: true,
        wantsToTalk: true,
        moodLabel: { es: "Con Nammigris y Junior", en: "With Nammigris & Junior" },
        dialogue: {
          es: ["Mira cómo Nammigris le hace caras a Junior y él no para de reírse."],
          en: ["Look how Nammigris makes funny faces at Junior and he won't stop laughing."]
        }
      },
      {
        id: "junior-oct4",
        name: { es: "Junior (3 años)", en: "Junior (3 yrs)" },
        x: 760,
        y: 420,
        skin: "#8a5432",
        hair: "#18181b",
        shirt: "#1d4ed8",
        isChild: true,
        childScale: 0.48,
        hidden: true,
        wantsToTalk: false,
        moodLabel: { es: "Riéndose con Nammigris", en: "Laughing with Nammigris" },
        refusal: {
          es: "(Junior se ríe a carcajadas mientras Nammigris juega con él y le hace caras graciosas junto a Chabe).",
          en: "(Junior laughs out loud while Nammigris plays with him and makes funny faces alongside Chabe)."
        },
        dialogue: { es: [""], en: [""] }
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
const audioTimerPill = document.getElementById("audio-timer-pill");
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

const oncomingCarsList = oncomingCars;
function resetMotoRunTraffic() {
  oncomingCarsList.length = 0;
  oncomingSpawnCooldown = 35;
  motoSurvivalTimer = MOTO_SURVIVAL_SECONDS;
  motoLastTickTime = performance.now();
  motoCrashBannerTimer = 0;
}

function spawnOncomingCar() {
  const laneYOptions = [278, 332, 388, 444];
  const y = laneYOptions[Math.floor(Math.random() * laneYOptions.length)];
  const colors = ["#ef4444", "#f97316", "#eab308", "#a855f7", "#ec4899", "#14b8a6"];
  oncomingCarsList.push({
    x: canvas.width + 95,
    y,
    w: 88,
    h: 34,
    speed: 5.4 + Math.random() * 1.8,
    color: colors[Math.floor(Math.random() * colors.length)]
  });
}

function goToSteysyFarewell() {
  const idx = scenes.findIndex((s) => s.type === "steysy-farewell");
  if (idx !== -1) enterGame(idx);
}

function goToKikoVillaNight() {
  const idx = scenes.findIndex((s) => s.type === "kiko-villa");
  if (idx !== -1) enterGame(idx);
}

function goToSundayMass() {
  const idx = scenes.findIndex((s) => s.type === "church-mass");
  if (idx !== -1) enterGame(idx);
}

function goToPatioTitoInvite() {
  const idx = scenes.findIndex((s) => s.type === "patio-tito-invite");
  if (idx !== -1) enterGame(idx);
}

function goToTitoVilla() {
  const idx = scenes.findIndex((s) => s.type === "tito-villa");
  if (idx !== -1) enterGame(idx);
}

function goToOct4FirstDate() {
  const idx = scenes.findIndex((s) => s.type === "oct4-date");
  if (idx !== -1) enterGame(idx);
}

function isOct4TimedDriveActive() {
  const scene = scenes[currentSceneIdx];
  return (
    scene &&
    scene.type === "oct4-date" &&
    (oct4State.phase === "drive-to-bon" || oct4State.phase === "drive-highway-bk")
  );
}

function syncSceneLockUi() {
  if (audioTimerPill) {
    if (isOct4TimedDriveActive()) {
      const rem =
        oct4State.phase === "drive-to-bon"
          ? Math.max(0, Math.ceil(OCT4_BON_DRIVE_SECONDS - oct4State.bonDriveElapsed))
          : Math.max(0, Math.ceil(OCT4_HIGHWAY_BK_DRIVE_SECONDS - oct4State.highwayDriveElapsed));
      audioTimerPill.classList.remove("hidden");
      audioTimerPill.textContent = `00:${String(rem).padStart(2, "0")}`;
    } else {
      audioTimerPill.classList.add("hidden");
    }
  }
  btnSwitchScene.disabled = Boolean(isOct4TimedDriveActive());
}

function initOct4Scene() {
  stopBachataBg();
  oct4State.phase = "rain-house";
  oct4State.gaveRoses = false;
  oct4State.bonDriveElapsed = 0;
  oct4State.triedSeasonalFlavor = false;
  oct4State.orderedBonFlavors = false;
  oct4State.highwayDriveElapsed = 0;
  oct4State.orderedAndAteBk9 = false;
  oct4State.ateKingMixOnReturn = false;
  oct4State.uncleWentToCalm = false;
  oct4State.uncleApproachingSteysy = false;

  const scene = scenes.find((s) => s.type === "oct4-date");
  if (!scene) return;
  const nammi = scene.npcs.find((n) => n.id === "nammi-oct4");
  const clerk = scene.npcs.find((n) => n.id === "clerk-oct4");
  const steysy = scene.npcs.find((n) => n.id === "steysy-oct4");
  const tio = scene.npcs.find((n) => n.id === "tio-oct4");
  const chabe = scene.npcs.find((n) => n.id === "chabe-oct4");
  const junior = scene.npcs.find((n) => n.id === "junior-oct4");

  if (nammi) {
    nammi.x = 470;
    nammi.y = 392;
    nammi.hidden = false;
    nammi.dialogue = {
      es: ["Está lloviendo aquí afuera. ¿Listos para arrancar hacia Helados Bon?"],
      en: ["It's raining outside here. Ready to head toward Helados Bon?"]
    };
    nammi.moodLabel = { es: "En la lluvia", en: "In the rain" };
  }
  if (clerk) clerk.hidden = true;
  if (steysy) steysy.hidden = true;
  if (tio) {
    tio.hidden = true;
    tio.x = 355;
    tio.y = 382;
  }
  if (chabe) chabe.hidden = true;
  if (junior) junior.hidden = true;
  syncSceneLockUi();
}

function triggerUncleApproachAndCalmSteysy() {
  const scene = scenes.find((s) => s.type === "oct4-date");
  if (!scene) return;
  const tio = scene.npcs.find((n) => n.id === "tio-oct4");
  const steysy = scene.npcs.find((n) => n.id === "steysy-oct4");
  if (tio && steysy) {
    tio.hidden = false;
    steysy.hidden = false;
    tio.x = steysy.x + 52;
    tio.y = steysy.y;
  }
  oct4State.uncleApproachingSteysy = true;
  oct4State.uncleWentToCalm = true;
  oct4State.ateKingMixOnReturn = true;

  activeDialogueNpc = tio || {
    id: "tio-oct4",
    name: { es: "Tío", en: "Uncle" },
    wantsToTalk: true,
    moodLabel: { es: "Hablando con Steysy", en: "Talking with Steysy" },
    dialogue: {
      es: ["¿Qué es lo que pasa Steysy? Solo cálmate y deja esa ira."],
      en: ["What's going on Steysy? Just calm down and let go of that anger."]
    }
  };
  activeDialogueStep = 0;
  dialogueCard.classList.remove("hidden");
  renderDialogueBox();
}

function setOct4Phase(nextPhase) {
  oct4State.phase = nextPhase;
  const scene = scenes.find((s) => s.type === "oct4-date");
  if (!scene) return;

  const nammi = scene.npcs.find((n) => n.id === "nammi-oct4");
  const clerk = scene.npcs.find((n) => n.id === "clerk-oct4");
  const steysy = scene.npcs.find((n) => n.id === "steysy-oct4");
  const tio = scene.npcs.find((n) => n.id === "tio-oct4");
  const chabe = scene.npcs.find((n) => n.id === "chabe-oct4");
  const junior = scene.npcs.find((n) => n.id === "junior-oct4");

  if (nextPhase === "drive-to-bon") {
    oct4State.gaveRoses = true;
    oct4State.bonDriveElapsed = 0;
    startThemeMusic("yo-se");
    closeDialogue();
  } else if (nextPhase === "bon-entrance") {
    stopBachataBg();
    if (clerk) {
      clerk.x = 635;
      clerk.y = 392;
      clerk.hidden = false;
      clerk.dialogue = {
        es: ["¡Buenas! ¿Quieren probar el sabor de temporada?"],
        en: ["Welcome! Would you like to try the seasonal flavor?"]
      };
    }
    if (nammi) {
      nammi.x = 535;
      nammi.y = 395;
      nammi.hidden = false;
      nammi.moodLabel = { es: "Dentro de Helados Bon", en: "Inside Helados Bon" };
      nammi.dialogue = {
        es: ["¡Sí, probemos el sabor de temporada! Yo quiero fresa con Oreo y chocolate."],
        en: ["Yes, let's try the seasonal flavor! I'll have strawberry with Oreo and chocolate."]
      };
    }
    player.x = 445;
    player.y = 395;
  } else if (nextPhase === "bon-upstairs") {
    oct4State.orderedBonFlavors = true;
    if (clerk) clerk.hidden = true;
    if (nammi) {
      nammi.x = 565;
      nammi.y = 395;
      nammi.hidden = false;
      nammi.moodLabel = { es: "Segunda y última planta · Frente a frente", en: "Second & top floor · Face-to-face" };
      nammi.dialogue = {
        es: ["Qué rico estar aquí arriba frente a frente: mi fresa con Oreo y chocolate, y tu fresa, kiwi y caramelo con mermelada de fresa."],
        en: ["So nice up here face-to-face: my strawberry with Oreo and chocolate, and your strawberry, kiwi, and caramel with strawberry jam."]
      };
    }
    player.x = 425;
    player.y = 395;
  } else if (nextPhase === "drive-highway-bk") {
    oct4State.highwayDriveElapsed = 0;
    startThemeMusic("hip-hop");
    closeDialogue();
  } else if (nextPhase === "burger-king") {
    stopBachataBg();
    if (nammi) {
      nammi.x = 565;
      nammi.y = 395;
      nammi.hidden = false;
      nammi.moodLabel = { es: "En Burger King · 2 #9 y 1 King Mix de Oreo", en: "At Burger King · 2 #9s & 1 Oreo King Mix" };
      nammi.dialogue = {
        es: ["Entramos a Burger King, ordenamos, nos sentamos y nos llamaron por 2 número 9 y 1 King Mix de Oreo. ¡Comamos los dos número 9!"],
        en: ["We went into Burger King, ordered, sat down, and got called for 2 number 9s and 1 Oreo King Mix. Let's eat both number 9s!"]
      };
    }
    player.x = 475;
    player.y = 395;
  } else if (nextPhase === "late-return") {
    stopBachataBg();
    if (steysy) {
      steysy.x = 235;
      steysy.y = 382;
      steysy.hidden = false;
    }
    if (tio) {
      tio.x = 395;
      tio.y = 382;
      tio.hidden = false;
    }
    if (chabe) chabe.hidden = false;
    if (junior) junior.hidden = false;

    if (nammi) {
      nammi.x = 620;
      nammi.y = 395;
      nammi.hidden = false;
      nammi.moodLabel = { es: "Jugando con Junior · Haciéndole caras", en: "Playing with Junior · Making faces" };
      nammi.dialogue = {
        es: ["En el camino de regreso nos comimos el King Mix de Oreo. ¡Mira cómo se ríe Junior cuando le hago caras mientras Tío se acerca a calmar a Steysy!"],
        en: ["On the ride back we ate the Oreo King Mix. Look how Junior laughs when I make faces at him while Uncle walks up to calm Steysy!"]
      };
    }
    player.x = 460;
    player.y = 408;
  }
  syncSceneLockUi();
}

/* ================= DESPEDIDA, MISA, DOMINÓ Y CHAT ================= */
function checkAllFarewellTalked() {
  const scene = scenes.find((s) => s.type === "steysy-farewell");
  if (!scene) return false;
  const talkableIds = scene.npcs.filter((n) => n.wantsToTalk).map((n) => n.id);
  return talkableIds.every((id) => Boolean(farewellState.talkedTo[id]));
}

function checkAllMassTalked() {
  const scene = scenes.find((s) => s.type === "church-mass");
  if (!scene) return false;
  const talkableIds = scene.npcs.filter((n) => n.wantsToTalk).map((n) => n.id);
  return talkableIds.every((id) => Boolean(massState.talkedTo[id]));
}

function startMassDismissalAnimation() {
  closeDialogue();
  massState.dismissalAnimActive = true;
  massState.dismissalTimer = 180;
}

function eatChickenInVilla() {
  villaState.ateChicken = true;
  villaState.chickenBannerTimer = 150;
  dlgText.textContent =
    lang === "es"
      ? "¡Comieron pollo todos juntos en la villa de Kiko! Solo con Nammigris puedes jugar dominó."
      : "Everyone ate chicken together at Kiko's villa! Only with Nammigris can you play dominoes.";
}

function resetDominoMatch(mode = "kiko") {
  dominoState.mode = mode;
  dominoState.finished = false;
  dominoState.playerTeamScore = 0;
  dominoState.rivalTeamScore = 0;
  dominoState.leftEnd = 4;
  dominoState.rightEnd = 6;
  dominoState.selectedTileIdx = 0;
  dominoState.playedChain = [{ a: 4, b: 6 }];
  dominoState.hand = [
    { a: 6, b: 6 },
    { a: 6, b: 3 },
    { a: 4, b: 2 },
    { a: 5, b: 1 },
    { a: 2, b: 0 },
    { a: 5, b: 4 },
    { a: 3, b: 1 }
  ];
  dominoState.rivalHandCount = 7;
  dominoState.statusMsg =
    lang === "es"
      ? "Elige una ficha [1-7] y juégala por Izquierda [A / ←] o Derecha [D / →], o pasa [P]."
      : "Pick a tile [1-7] and play Left [A / ←] or Right [D / →], or pass [P].";
  dominoState.reactionLine = "";
}

function openDominoMatch(mode = "kiko") {
  if (mode === "kiko" && !villaState.ateChicken) {
    closeDialogue();
    activeDialogueNpc = {
      id: "kiko-eat-first",
      name: { es: "Kiko", en: "Kiko" },
      wantsToTalk: true,
      moodLabel: { es: "Pollo primero", en: "Chicken first" },
      dialogue: {
        es: ["¡Hey, primero comemos pollo todos juntos y después juegas dominó con Nammigris!"],
        en: ["Hey, we eat chicken together first and then play dominoes with Nammigris!"]
      }
    };
    activeDialogueStep = 0;
    dialogueCard.classList.remove("hidden");
    renderDialogueBox();
    return;
  }

  closeDialogue();
  resetDominoMatch(mode);
  dominoState.open = true;
}

function finishDominoMatch(wonByPlayerTeam) {
  dominoState.open = false;
  dominoState.finished = true;

  if (dominoState.mode === "tito") {
    titoVillaState.lostToCheaters = true;
    dominoState.rivalTeamScore = Math.max(100, dominoState.rivalTeamScore + 35);
    dominoState.reactionLine = CHEATERS_LOSS_QUOTE;

    activeDialogueNpc = {
      id: "tito-cheaters-reaction",
      name: { es: "Tú y Chiquito", en: "You & Chiquito" },
      wantsToTalk: true,
      moodLabel: { es: "Perdieron de repente", en: "Sudden loss" },
      dialogue: {
        es: [CHEATERS_LOSS_QUOTE],
        en: [CHEATERS_LOSS_QUOTE]
      }
    };
    activeDialogueStep = 0;
    dialogueCard.classList.remove("hidden");
    renderDialogueBox();
    return;
  }

  if (wonByPlayerTeam) {
    dominoState.playerTeamScore = Math.max(100, dominoState.playerTeamScore + 35);
    dominoState.reactionLine = DOMINO_WIN_QUOTE;
  } else {
    dominoState.rivalTeamScore = Math.max(100, dominoState.rivalTeamScore + 30);
    dominoState.reactionLine =
      lang === "es"
        ? "(Te quedas callado mirando la mesa en silencio...)"
        : "(You stay quiet looking at the table in silence...)";
  }

  activeDialogueNpc = {
    id: "player-domino-reaction",
    name: { es: "Tú", en: "You" },
    wantsToTalk: true,
    moodLabel: {
      es: wonByPlayerTeam ? "Ganaron tú y Nammigris" : "No ganaron esta vez",
      en: wonByPlayerTeam ? "You & Nammigris won" : "Didn't win this time"
    },
    dialogue: {
      es: [dominoState.reactionLine],
      en: [dominoState.reactionLine]
    }
  };
  activeDialogueStep = 0;
  dialogueCard.classList.remove("hidden");
  renderDialogueBox();
}

function applyRivalTurnAndCheckWinner() {
  if (dominoState.mode === "tito") {
    finishDominoMatch(false);
    return;
  }

  if (dominoState.playerTeamScore >= 100 || dominoState.hand.length === 0) {
    finishDominoMatch(true);
    return;
  }
  if (dominoState.rivalTeamScore >= 100) {
    finishDominoMatch(false);
    return;
  }

  if (dominoState.rivalHandCount > 0) {
    dominoState.rivalHandCount -= 1;
    dominoState.rivalTeamScore += 20;
    const nextPip = (dominoState.rightEnd + 2) % 7;
    dominoState.playedChain.push({ a: dominoState.rightEnd, b: nextPip });
    dominoState.rightEnd = nextPip;
  }

  if (dominoState.rivalTeamScore >= 100 || dominoState.rivalHandCount === 0) {
    finishDominoMatch(false);
  }
}

function playSelectedDominoOnSide(side) {
  if (!dominoState.open || dominoState.finished) return;
  const idx = dominoState.selectedTileIdx;
  const tile = dominoState.hand[idx];
  if (!tile) return;

  if (side === "left") {
    if (tile.b === dominoState.leftEnd) {
      dominoState.playedChain.unshift({ a: tile.a, b: tile.b });
      dominoState.leftEnd = tile.a;
      dominoState.hand.splice(idx, 1);
      dominoState.playerTeamScore += 35;
      dominoState.statusMsg = `Jugaste [${tile.a}|${tile.b}] a la izquierda.`;
    } else if (tile.a === dominoState.leftEnd) {
      dominoState.playedChain.unshift({ a: tile.b, b: tile.a });
      dominoState.leftEnd = tile.b;
      dominoState.hand.splice(idx, 1);
      dominoState.playerTeamScore += 35;
      dominoState.statusMsg = `Jugaste [${tile.b}|${tile.a}] a la izquierda.`;
    } else {
      dominoState.statusMsg = `Esa ficha no pega con el extremo izquierdo [${dominoState.leftEnd}].`;
      return;
    }
  } else {
    if (tile.a === dominoState.rightEnd) {
      dominoState.playedChain.push({ a: tile.a, b: tile.b });
      dominoState.rightEnd = tile.b;
      dominoState.hand.splice(idx, 1);
      dominoState.playerTeamScore += 35;
      dominoState.statusMsg = `Jugaste [${tile.a}|${tile.b}] a la derecha.`;
    } else if (tile.b === dominoState.rightEnd) {
      dominoState.playedChain.push({ a: tile.b, b: tile.a });
      dominoState.rightEnd = tile.a;
      dominoState.hand.splice(idx, 1);
      dominoState.playerTeamScore += 35;
      dominoState.statusMsg = `Jugaste [${tile.b}|${tile.a}] a la derecha.`;
    } else {
      dominoState.statusMsg = `Esa ficha no pega con el extremo derecho [${dominoState.rightEnd}].`;
      return;
    }
  }

  dominoState.selectedTileIdx = Math.max(0, Math.min(dominoState.selectedTileIdx, dominoState.hand.length - 1));
  applyRivalTurnAndCheckWinner();
}

function passDominoTurn() {
  if (!dominoState.open || dominoState.finished) return;
  dominoState.rivalTeamScore += 25;
  dominoState.statusMsg =
    dominoState.mode === "tito"
      ? "Pasaste turno · Tramposo 1 y Tramposo 2 sumaron."
      : "Pasaste turno · Esterling y Chiquito sumaron 25 pts.";
  applyRivalTurnAndCheckWinner();
}

function drawDominoPips(cx, cy, value, dotRadius = 2.4, offset = 7.5) {
  const layouts = {
    0: [],
    1: [[0, 0]],
    2: [[-offset, -offset], [offset, offset]],
    3: [[-offset, -offset], [0, 0], [offset, offset]],
    4: [[-offset, -offset], [offset, -offset], [-offset, offset], [offset, offset]],
    5: [[-offset, -offset], [offset, -offset], [0, 0], [-offset, offset], [offset, offset]],
    6: [
      [-offset, -offset], [offset, -offset],
      [-offset, 0], [offset, 0],
      [-offset, offset], [offset, offset]
    ]
  };
  const coords = layouts[value] || [];
  ctx.fillStyle = "#0f172a";
  coords.forEach(([dx, dy]) => {
    ctx.beginPath();
    ctx.arc(cx + dx, cy + dy, dotRadius, 0, Math.PI * 2);
    ctx.fill();
  });
}

function drawDominoTileWithPips(x, y, w, h, a, b, isSelected = false) {
  ctx.save();
  ctx.fillStyle = "#f8fafc";
  ctx.beginPath();
  ctx.roundRect(x, y, w, h, 6);
  ctx.fill();

  ctx.strokeStyle = isSelected ? "#facc15" : "#0f172a";
  ctx.lineWidth = isSelected ? 3 : 2;
  ctx.strokeRect(x, y, w, h);

  ctx.strokeStyle = "#1e293b";
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.moveTo(x + w / 2, y + 5);
  ctx.lineTo(x + w / 2, y + h - 5);
  ctx.stroke();

  drawDominoPips(x + w * 0.25, y + h / 2, a, 2.2, 6.5);
  drawDominoPips(x + w * 0.75, y + h / 2, b, 2.2, 6.5);
  ctx.restore();
}

function drawDominoOverlay() {
  if (!dominoState.open || dominoState.finished) return;

  const isTitoMode = dominoState.mode === "tito";
  const pairLabel = isTitoMode
    ? "DOMINÓ · Tú + Chiquito vs. Tramposo 1 + Tramposo 2"
    : "DOMINÓ · Tú + Nammigris vs. Esterling + Chiquito";
  const scoreLabel = isTitoMode
    ? `Tú + Chiquito: ${dominoState.playerTeamScore} pts (${dominoState.hand.length} fichas)   |   Tramposo 1 + Tramposo 2: ${dominoState.rivalTeamScore} pts`
    : `Tú + Nammigris: ${dominoState.playerTeamScore} pts (${dominoState.hand.length} fichas)   |   Esterling + Chiquito: ${dominoState.rivalTeamScore} pts (${dominoState.rivalHandCount} fichas)`;

  ctx.save();
  ctx.fillStyle = "rgba(9, 13, 22, 0.92)";
  ctx.fillRect(65, 62, canvas.width - 130, canvas.height - 124);

  ctx.strokeStyle = "#fde68a";
  ctx.lineWidth = 2;
  ctx.strokeRect(65, 62, canvas.width - 130, canvas.height - 124);

  ctx.fillStyle = "#fde68a";
  ctx.font = "800 17px system-ui, sans-serif";
  ctx.textAlign = "center";
  ctx.fillText(pairLabel, canvas.width / 2, 96);

  ctx.fillStyle = "#f8fafc";
  ctx.font = "700 13px system-ui, sans-serif";
  ctx.fillText(scoreLabel, canvas.width / 2, 122);

  const visibleChain = dominoState.playedChain.slice(-6);
  const chainW = 54;
  const chainGap = 8;
  const chainStartX = canvas.width / 2 - (visibleChain.length * (chainW + chainGap)) / 2;
  visibleChain.forEach((t, i) => {
    drawDominoTileWithPips(chainStartX + i * (chainW + chainGap), 146, chainW, 28, t.a, t.b, false);
  });

  ctx.fillStyle = "#93c5fd";
  ctx.font = "700 13px system-ui, sans-serif";
  ctx.fillText(
    `Izquierda: [ ${dominoState.leftEnd} ]   ·   Derecha: [ ${dominoState.rightEnd} ]`,
    canvas.width / 2,
    196
  );

  ctx.fillStyle = "#1e3a8a";
  ctx.fillRect(canvas.width / 2 - 220, 212, 130, 30);
  ctx.fillStyle = "#14532d";
  ctx.fillRect(canvas.width / 2 - 65, 212, 130, 30);
  ctx.fillStyle = "#7f1d1d";
  ctx.fillRect(canvas.width / 2 + 90, 212, 130, 30);

  ctx.fillStyle = "#ffffff";
  ctx.font = "700 12px system-ui, sans-serif";
  ctx.fillText("← Izquierda [A]", canvas.width / 2 - 155, 231);
  ctx.fillText("Derecha [D] →", canvas.width / 2, 231);
  ctx.fillText("Pasar [P]", canvas.width / 2 + 155, 231);

  const tileW = 64;
  const tileH = 38;
  const gap = 10;
  const handStartX = canvas.width / 2 - (dominoState.hand.length * (tileW + gap)) / 2;

  dominoState.hand.forEach((tile, idx) => {
    const tx = handStartX + idx * (tileW + gap);
    const ty = 270;
    drawDominoTileWithPips(tx, ty, tileW, tileH, tile.a, tile.b, idx === dominoState.selectedTileIdx);

    ctx.fillStyle = idx === dominoState.selectedTileIdx ? "#facc15" : "#cbd5e1";
    ctx.font = "700 11px system-ui, sans-serif";
    ctx.fillText(`[${idx + 1}]`, tx + tileW / 2, ty + tileH + 15);
  });

  ctx.fillStyle = "#fde68a";
  ctx.font = "600 13px system-ui, sans-serif";
  ctx.fillText(dominoState.statusMsg, canvas.width / 2, 368);

  ctx.fillStyle = "rgba(255,255,255,0.62)";
  ctx.font = "500 12px system-ui, sans-serif";
  ctx.fillText(
    "Clic en ficha para elegir · [A/←] Izquierda · [D/→] Derecha · [P] Pasar · [Esc] Salir",
    canvas.width / 2,
    canvas.height - 82
  );
  ctx.restore();
}

let homeChatOpen = false;

function openHomeChatWithNammigris() {
  homeChatOpen = true;
  homeChatIndex = HOME_CHAT_MESSAGES.length - 1;
  homeNarratorRevealed = true;
}

function drawHomeChatOverlay() {
  if (!homeChatOpen) return;

  ctx.save();
  ctx.fillStyle = "rgba(9, 13, 22, 0.94)";
  ctx.fillRect(55, 32, canvas.width - 110, canvas.height - 64);

  ctx.strokeStyle = "#93c5fd";
  ctx.lineWidth = 2;
  ctx.strokeRect(55, 32, canvas.width - 110, canvas.height - 64);

  ctx.fillStyle = "#fde68a";
  ctx.font = "800 16px system-ui, sans-serif";
  ctx.textAlign = "center";
  ctx.fillText(
    lang === "es"
      ? "TELÉFONO · MENSAJES CON NAMMIGRIS (AL LLEGAR A CASA)"
      : "PHONE · MESSAGES WITH NAMMIGRIS (ARRIVING HOME)",
    canvas.width / 2,
    60
  );

  const isLastMsg = homeChatIndex === HOME_CHAT_MESSAGES.length - 1;
  const showNarrator = isLastMsg && homeNarratorRevealed;

  if (showNarrator) {
    const lastMsg = HOME_CHAT_MESSAGES[homeChatIndex];
    const senderName = lastMsg.sender[lang] || lastMsg.sender.es;
    const messageBody = lastMsg.text[lang] || lastMsg.text.es;
    const boxW = canvas.width - 150;
    const boxX = 75;

    ctx.fillStyle = "#1e293b";
    ctx.beginPath();
    ctx.roundRect(boxX, 78, boxW, 96, 10);
    ctx.fill();

    ctx.fillStyle = "#fde68a";
    ctx.font = "700 11px system-ui, sans-serif";
    ctx.textAlign = "left";
    ctx.fillText(senderName, boxX + 12, 95);

    ctx.fillStyle = "#f8fafc";
    ctx.font = "500 11.5px system-ui, sans-serif";
    const mWords = messageBody.split(" ");
    let mLine = "";
    let mY = 112;
    for (let w = 0; w < mWords.length; w++) {
      const testLine = mLine ? `${mLine} ${mWords[w]}` : mWords[w];
      if (ctx.measureText(testLine).width > boxW - 24) {
        ctx.fillText(mLine, boxX + 12, mY);
        mLine = mWords[w];
        mY += 14;
      } else {
        mLine = testLine;
      }
    }
    if (mLine) ctx.fillText(mLine, boxX + 12, mY);

    ctx.fillStyle = "#2b1d38";
    ctx.beginPath();
    ctx.roundRect(boxX, 188, boxW, 250, 12);
    ctx.fill();
    ctx.strokeStyle = "#f59e0b";
    ctx.lineWidth = 1.8;
    ctx.strokeRect(boxX, 188, boxW, 250);

    const narratorTitle = HOME_NARRATOR_CLOSING.speaker[lang] || HOME_NARRATOR_CLOSING.speaker.es;
    const narratorBody = HOME_NARRATOR_CLOSING.text[lang] || HOME_NARRATOR_CLOSING.text.es;

    ctx.fillStyle = "#fde68a";
    ctx.font = "800 13px system-ui, sans-serif";
    ctx.fillText(`✦ ${narratorTitle}`, boxX + 16, 212);

    ctx.fillStyle = "#fef3c7";
    ctx.font = "500 13px system-ui, sans-serif";
    const nWords = narratorBody.split(" ");
    let nLine = "";
    let nY = 236;
    for (let w = 0; w < nWords.length; w++) {
      const testLine = nLine ? `${nLine} ${nWords[w]}` : nWords[w];
      if (ctx.measureText(testLine).width > boxW - 32) {
        ctx.fillText(nLine, boxX + 16, nY);
        nLine = nWords[w];
        nY += 19;
      } else {
        nLine = testLine;
      }
    }
    if (nLine) ctx.fillText(nLine, boxX + 16, nY);

    ctx.fillStyle = "#be123c";
    ctx.beginPath();
    ctx.roundRect(canvas.width / 2 - 225, canvas.height - 96, 450, 32, 8);
    ctx.fill();
    ctx.fillStyle = "#ffffff";
    ctx.font = "800 12px system-ui, sans-serif";
    ctx.textAlign = "center";
    ctx.fillText(uiStrings[lang].goOct4DateBtn, canvas.width / 2, canvas.height - 76);
  } else {
    const visibleCount = Math.min(4, homeChatIndex + 1);
    const startIdx = Math.max(0, homeChatIndex - visibleCount + 1);
    let yCursor = 84;

    for (let i = startIdx; i <= homeChatIndex; i++) {
      const msg = HOME_CHAT_MESSAGES[i];
      const isLeft = msg.side === "left";
      const boxW = canvas.width - 230;
      const boxX = isLeft ? 85 : 145;
      const senderName = msg.sender[lang] || msg.sender.es;
      const messageBody = msg.text[lang] || msg.text.es;

      ctx.fillStyle = isLeft ? "#1e293b" : "#1d4ed8";
      ctx.beginPath();
      ctx.roundRect(boxX, yCursor, boxW, 84, 10);
      ctx.fill();

      ctx.fillStyle = isLeft ? "#fde68a" : "#bfdbfe";
      ctx.font = "700 11px system-ui, sans-serif";
      ctx.textAlign = "left";
      ctx.fillText(senderName, boxX + 12, yCursor + 16);

      ctx.fillStyle = "#f8fafc";
      ctx.font = "500 11.5px system-ui, sans-serif";
      const words = messageBody.split(" ");
      let line = "";
      let lineY = yCursor + 32;
      for (let w = 0; w < words.length; w++) {
        const testLine = line ? `${line} ${words[w]}` : words[w];
        if (ctx.measureText(testLine).width > boxW - 24) {
          ctx.fillText(line, boxX + 12, lineY);
          line = words[w];
          lineY += 14;
        } else {
          line = testLine;
        }
      }
      if (line) {
        ctx.fillText(line, boxX + 12, lineY);
      }

      yCursor += 94;
    }
  }

  ctx.fillStyle = "#93c5fd";
  ctx.font = "600 12px system-ui, sans-serif";
  ctx.textAlign = "center";
  ctx.fillText(
    lang === "es"
      ? `Clic / [→ / D] Avanzar · [← / A] Anterior · [Enter] Avanzar · [Esc] Cerrar`
      : `Click / [→ / D] Advance · [← / A] Prev · [Enter] Advance · [Esc] Close`,
    canvas.width / 2,
    canvas.height - 44
  );
  ctx.restore();
}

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

/* ================= LÓGICA DEL DÍA DEL RÍO (13 DE SEPTIEMBRE) ================= */
function initRiverDayScene() {
  riverDayState.introStarted = true;
  riverDayState.introDone = false;
  riverDayState.introProgress = 0;
  riverDayState.uncleAwayTimer = 0;
  riverDayState.uncleGone = false;
  riverDayState.uncleReturned = false;
  riverDayState.talkedTo = {};
  riverDayState.unlockedActivities = false;

  const scene = scenes.find((s) => s.type === "river-day");
  if (scene) {
    const uncle = scene.npcs.find((n) => n.id === "tio-river");
    if (uncle) {
      uncle.x = 215;
      uncle.y = 392;
      uncle.hidden = false;
    }
  }
}

function checkAllRiverTalked() {
  const scene = scenes.find((s) => s.type === "river-day");
  if (!scene) return false;
  const talkableIds = scene.npcs.filter((n) => n.wantsToTalk).map((n) => n.id);
  return talkableIds.every((id) => Boolean(riverDayState.talkedTo[id]));
}

function triggerUncleSandTrip() {
  riverDayState.uncleAwayTimer = 180;
  riverDayState.uncleGone = true;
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
  resetMotoRunTraffic();
  farewellState.talkedTo = {};
  farewellState.transitionedToKiko = false;
  villaState.ateChicken = false;
  villaState.chickenBannerTimer = 0;
  massState.preachingDone = false;
  massState.preachingDuration = TOTAL_SERMON_FRAMES;
  massState.preachingTimer = TOTAL_SERMON_FRAMES;
  massState.talkedTo = {};
  massState.dismissalAnimActive = false;
  massState.dismissalTimer = 0;
  titoVillaState.lostToCheaters = false;
  titoVillaState.poolTagActive = false;
  titoVillaState.poolTagTimer = 0;
  homeChatOpen = false;
  homeNarratorRevealed = false;
  dominoState.open = false;
  dominoState.finished = false;
  riverSplashTimer = 0;
  stopBachataBg();
  closeDialogue();
  photoModal.classList.add("hidden");
  tttModal.classList.add("hidden");
  c4Modal.classList.add("hidden");

  const scene = scenes[currentSceneIdx];
  if (scene.type !== "river-day") {
    riverDayState.unlockedActivities = false;
  }

  if (scene.type === "crossing") {
    player.x = 240;
    player.y = 445;
    spawnTrafficCar();
  } else if (scene.type === "river-day") {
    player.x = 150;
    player.y = 395;
    initRiverDayScene();
  } else if (scene.type === "moto-run") {
    player.x = 540;
    player.y = 345;
  } else if (scene.type === "steysy-farewell") {
    player.x = 240;
    player.y = 395;
  } else if (scene.type === "kiko-villa") {
    player.x = 425;
    player.y = 484;
    startBachataBg();
  } else if (scene.type === "church-mass") {
    player.x = 295;
    player.y = 468;
  } else if (scene.type === "patio-tito-invite") {
    player.x = 240;
    player.y = 395;
  } else if (scene.type === "tito-villa") {
    player.x = 140;
    player.y = 415;
  } else if (scene.type === "oct4-date") {
    player.x = 395;
    player.y = 395;
    initOct4Scene();
  } else {
    player.x = 150;
    player.y = 395;
  }

  syncSceneLockUi();
  startScreen.classList.add("hidden");
  gameScreen.classList.remove("hidden");
  applyLanguage();
}

function returnToMenu() {
  stopBachataBg();
  closeDialogue();
  syncSceneLockUi();
  gameScreen.classList.add("hidden");
  startScreen.classList.remove("hidden");
}

/* ================= INTERACCIÓN Y DIÁLOGOS ================= */
function findNearestNpc() {
  const scene = scenes[currentSceneIdx];
  let closest = null;
  let minDist = 88;

  for (const npc of scene.npcs) {
    if (npc.hidden) continue;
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
  const scene = scenes[currentSceneIdx];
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
    }
    btnNextLine.textContent = t.closeBtn;
    return;
  }

  const lines = activeDialogueNpc.dialogue[lang];
  if (activeDialogueNpc.id === "tio-river") {
    dlgText.textContent = riverDayState.uncleReturned
      ? lang === "es"
        ? "¡Vámonos pues, que ya terminamos por aquí!"
        : "Let's go then, we're all set here!"
      : lines[0];
    btnNextLine.textContent = t.closeBtn;
  } else {
    dlgText.textContent = lines[activeDialogueStep] || lines[0];
    btnNextLine.textContent = activeDialogueStep < lines.length - 1 ? t.continueBtn : t.closeBtn;
  }

  if (scene && scene.type === "river-day" && riverDayState.unlockedActivities) {
    btnActionExtra.classList.remove("hidden");
    btnActionExtra.textContent = t.swimRiverBtn;
    btnActionExtra2.classList.remove("hidden");
    btnActionExtra2.textContent = t.rideMotosBtn;
  } else if (scene && scene.type === "kiko-villa") {
    if (activeDialogueNpc.id === "player-domino-reaction") {
      btnActionExtra.classList.remove("hidden");
      btnActionExtra.textContent = t.nextSundayMassBtn;
    } else if (activeDialogueNpc.id === "nammi-night") {
      btnActionExtra.classList.remove("hidden");
      btnActionExtra.textContent = t.eatChickenBtn;
      btnActionExtra2.classList.remove("hidden");
      btnActionExtra2.textContent = t.playDominoBtn;
    } else {
      btnActionExtra.classList.remove("hidden");
      btnActionExtra.textContent = t.eatChickenBtn;
    }
  } else if (scene && scene.type === "church-mass" && checkAllMassTalked()) {
    btnActionExtra.classList.remove("hidden");
    btnActionExtra.textContent = t.endMassPatioBtn;
  } else if (scene && scene.type === "patio-tito-invite") {
    btnActionExtra.classList.remove("hidden");
    btnActionExtra.textContent = t.goTitoVillaBtn;
  } else if (scene && scene.type === "tito-villa") {
    btnActionExtra.classList.remove("hidden");
    btnActionExtra.textContent = t.playTitoDominoBtn;
    btnActionExtra2.classList.remove("hidden");
    btnActionExtra2.textContent = titoVillaState.lostToCheaters ? t.poolTagBtn : t.goHomeChatBtn;
  } else if (scene && scene.type === "oct4-date") {
    if (oct4State.phase === "rain-house") {
      btnActionExtra.classList.remove("hidden");
      btnActionExtra.textContent = t.oct4FetchCrvRosesBtn;
    } else if (oct4State.phase === "bon-entrance") {
      btnActionExtra.classList.remove("hidden");
      btnActionExtra.textContent = t.oct4AskFlavorsBtn;
      btnActionExtra2.classList.remove("hidden");
      btnActionExtra2.textContent = t.oct4ChooseBonBtn;
    } else if (oct4State.phase === "bon-upstairs") {
      btnActionExtra.classList.remove("hidden");
      btnActionExtra.textContent = t.oct4ChooseBonBtn;
      btnActionExtra2.classList.remove("hidden");
      btnActionExtra2.textContent = t.oct4HighwayBkBtn;
    } else if (oct4State.phase === "burger-king") {
      btnActionExtra.classList.remove("hidden");
      btnActionExtra.textContent = t.oct4EatBk9Btn;
      btnActionExtra2.classList.remove("hidden");
      btnActionExtra2.textContent = t.oct4ReturnLateBtn;
    } else if (oct4State.phase === "late-return") {
      btnActionExtra.classList.remove("hidden");
      btnActionExtra.textContent = t.oct4UncleCalmBtn;
    }
  }
}

function triggerInteract() {
  retryBlockedAudioOnGesture();
  const scene = scenes[currentSceneIdx];

  if (homeChatOpen || (dominoState.open && !dominoState.finished)) {
    return;
  }
  if (scene.type === "river-day" && !riverDayState.introDone) {
    return;
  }
  if (isOct4TimedDriveActive()) {
    return;
  }
  if (scene.type === "church-mass" && (!massState.preachingDone || massState.dismissalAnimActive)) {
    return;
  }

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
      if (activeDialogueStep < lines.length - 1 && activeDialogueNpc.id !== "tio-river") {
        activeDialogueStep += 1;
        renderDialogueBox();
        return;
      }
    }

    if (activeDialogueNpc && activeDialogueNpc.id === "tio-river" && !riverDayState.uncleGone && !riverDayState.uncleReturned) {
      triggerUncleSandTrip();
    }

    if (scene.type === "river-day" && activeDialogueNpc && checkAllRiverTalked() && !riverDayState.unlockedActivities) {
      riverDayState.unlockedActivities = true;
      riverDayState.uncleReturned = true;
      activeDialogueNpc.hidden = false;
      activeDialogueNpc.x = 215;
    }

    if (scene.type === "steysy-farewell" && activeDialogueNpc) {
      farewellState.talkedTo[activeDialogueNpc.id] = true;
      if (checkAllFarewellTalked() && !farewellState.transitionedToKiko) {
        farewellState.transitionedToKiko = true;
        closeDialogue();
        goToKikoVillaNight();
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
    if (scene.type === "river-day" && riverDayState.unlockedActivities) {
      btnActionExtra.classList.remove("hidden");
      btnActionExtra.textContent = uiStrings[lang].swimRiverBtn;
      btnActionExtra2.classList.remove("hidden");
      btnActionExtra2.textContent = uiStrings[lang].rideMotosBtn;
    } else if (scene.type === "kiko-villa") {
      btnActionExtra.classList.remove("hidden");
      btnActionExtra.textContent = uiStrings[lang].eatChickenBtn;
    } else if (scene.type === "church-mass" && checkAllMassTalked()) {
      btnActionExtra.classList.remove("hidden");
      btnActionExtra.textContent = uiStrings[lang].endMassPatioBtn;
    } else if (scene.type === "patio-tito-invite") {
      btnActionExtra.classList.remove("hidden");
      btnActionExtra.textContent = uiStrings[lang].goTitoVillaBtn;
    } else if (scene.type === "tito-villa") {
      btnActionExtra.classList.remove("hidden");
      btnActionExtra.textContent = uiStrings[lang].playTitoDominoBtn;
      btnActionExtra2.classList.remove("hidden");
      btnActionExtra2.textContent = uiStrings[lang].poolTagBtn;
    } else if (scene.type === "oct4-date") {
      if (oct4State.phase === "rain-house") {
        btnActionExtra.classList.remove("hidden");
        btnActionExtra.textContent = uiStrings[lang].oct4FetchCrvRosesBtn;
      } else if (oct4State.phase === "bon-entrance") {
        btnActionExtra.classList.remove("hidden");
        btnActionExtra.textContent = uiStrings[lang].oct4AskFlavorsBtn;
        btnActionExtra2.classList.remove("hidden");
        btnActionExtra2.textContent = uiStrings[lang].oct4ChooseBonBtn;
      } else if (oct4State.phase === "bon-upstairs") {
        btnActionExtra.classList.remove("hidden");
        btnActionExtra.textContent = uiStrings[lang].oct4ChooseBonBtn;
        btnActionExtra2.classList.remove("hidden");
        btnActionExtra2.textContent = uiStrings[lang].oct4HighwayBkBtn;
      } else if (oct4State.phase === "burger-king") {
        btnActionExtra.classList.remove("hidden");
        btnActionExtra.textContent = uiStrings[lang].oct4EatBk9Btn;
        btnActionExtra2.classList.remove("hidden");
        btnActionExtra2.textContent = uiStrings[lang].oct4ReturnLateBtn;
      } else if (oct4State.phase === "late-return") {
        btnActionExtra.classList.remove("hidden");
        btnActionExtra.textContent = uiStrings[lang].oct4UncleCalmBtn;
      }
    }
    btnNextLine.textContent = uiStrings[lang].closeBtn;
    return;
  }

  if (scene.type === "oct4-date" && oct4State.phase === "late-return" && npc.id === "tio-oct4") {
    oct4State.uncleApproachingSteysy = true;
    oct4State.uncleWentToCalm = true;
  }

  activeDialogueNpc = npc;
  activeDialogueStep = 0;
  if (scene.type === "river-day") {
    riverDayState.talkedTo[npc.id] = true;
  }
  if (scene.type === "steysy-farewell") {
    farewellState.talkedTo[npc.id] = true;
  }
  if (scene.type === "church-mass" && npc.wantsToTalk) {
    massState.talkedTo[npc.id] = true;
  }
  dialogueCard.classList.remove("hidden");
  renderDialogueBox();
}

/* ================= DIBUJO DE MALETAS, JIPETA, MOTOS Y VEHÍCULOS ================= */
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

function drawSmallSuv(x, y, scale = 1) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(scale, scale);

  ctx.fillStyle = "rgba(0,0,0,0.35)";
  ctx.beginPath();
  ctx.ellipse(75, 52, 72, 9, 0, 0, Math.PI * 2);
  ctx.fill();

  ctx.fillStyle = "#cbd5e1";
  ctx.beginPath();
  ctx.roundRect(6, 14, 142, 34, 10);
  ctx.fill();

  ctx.fillStyle = "#94a3b8";
  ctx.beginPath();
  ctx.roundRect(24, -4, 98, 22, 8);
  ctx.fill();

  ctx.fillStyle = "#1e293b";
  ctx.fillRect(32, 1, 36, 13);
  ctx.fillRect(74, 1, 40, 13);

  ctx.fillStyle = "#0f172a";
  ctx.beginPath();
  ctx.arc(34, 48, 13, 0, Math.PI * 2);
  ctx.arc(118, 48, 13, 0, Math.PI * 2);
  ctx.fill();

  ctx.fillStyle = "#f8fafc";
  ctx.font = "700 10px system-ui, sans-serif";
  ctx.textAlign = "center";
  ctx.fillText("JIPETA", 76, 34);

  ctx.restore();
}

function drawBlackCrv(x, y, scale = 1) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(scale, scale);

  ctx.fillStyle = "rgba(0,0,0,0.42)";
  ctx.beginPath();
  ctx.ellipse(92, 62, 90, 10, 0, 0, Math.PI * 2);
  ctx.fill();

  ctx.fillStyle = "#0f172a";
  ctx.beginPath();
  ctx.roundRect(0, 16, 184, 40, 12);
  ctx.fill();

  ctx.fillStyle = "#1e293b";
  ctx.beginPath();
  ctx.roundRect(22, -4, 128, 26, 10);
  ctx.fill();

  ctx.fillStyle = "#38bdf8";
  ctx.fillRect(32, 1, 46, 16);
  ctx.fillRect(84, 1, 52, 16);

  ctx.fillStyle = "#090d16";
  ctx.beginPath();
  ctx.arc(38, 56, 16, 0, Math.PI * 2);
  ctx.arc(144, 56, 16, 0, Math.PI * 2);
  ctx.fill();

  ctx.fillStyle = "#cbd5e1";
  ctx.beginPath();
  ctx.arc(38, 56, 7, 0, Math.PI * 2);
  ctx.arc(144, 56, 7, 0, Math.PI * 2);
  ctx.fill();

  ctx.fillStyle = "#f8fafc";
  ctx.font = "800 10.5px system-ui, sans-serif";
  ctx.textAlign = "center";
  ctx.fillText("CR-V NEGRA", 92, 40);

  ctx.restore();
}

function drawRedRosesBouquet(x, y) {
  ctx.save();
  ctx.translate(x, y);
  ctx.strokeStyle = "#15803d";
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(0, 12);
  ctx.lineTo(-7, -6);
  ctx.moveTo(0, 12);
  ctx.lineTo(0, -9);
  ctx.moveTo(0, 12);
  ctx.lineTo(7, -6);
  ctx.stroke();

  ctx.fillStyle = "#fde68a";
  ctx.beginPath();
  ctx.moveTo(-9, 2);
  ctx.lineTo(9, 2);
  ctx.lineTo(0, 16);
  ctx.closePath();
  ctx.fill();

  [
    [-7, -7],
    [0, -10],
    [7, -7],
    [-3, -3],
    [4, -3]
  ].forEach(([rx, ry]) => {
    ctx.fillStyle = "#e11d48";
    ctx.beginPath();
    ctx.arc(rx, ry, 4.5, 0, Math.PI * 2);
    ctx.fill();
  });
  ctx.restore();
}

function drawMotoPaired(
  x,
  y,
  bikeColor,
  driverShirt,
  driverHair,
  driverSkin,
  passengerShirt,
  passengerHair,
  passengerSkin,
  label,
  wheelieAngle = 0
) {
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(wheelieAngle);

  ctx.fillStyle = "rgba(0,0,0,0.35)";
  ctx.beginPath();
  ctx.ellipse(0, 24, 34, 6, 0, 0, Math.PI * 2);
  ctx.fill();

  ctx.strokeStyle = "#0f172a";
  ctx.lineWidth = 4.5;
  ctx.beginPath();
  ctx.arc(-20, 15, 9, 0, Math.PI * 2);
  ctx.arc(20, 15, 9, 0, Math.PI * 2);
  ctx.stroke();

  ctx.fillStyle = bikeColor;
  ctx.beginPath();
  ctx.roundRect(-18, 1, 36, 10, 4);
  ctx.fill();

  if (passengerShirt) {
    ctx.fillStyle = passengerShirt;
    ctx.beginPath();
    ctx.roundRect(-21, -17, 15, 20, 5);
    ctx.fill();
    ctx.fillStyle = passengerSkin;
    ctx.beginPath();
    ctx.arc(-13, -25, 8.5, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = passengerHair;
    ctx.beginPath();
    ctx.arc(-13, -28, 8.5, Math.PI, 0);
    ctx.fill();
  }

  ctx.fillStyle = driverShirt;
  ctx.beginPath();
  ctx.roundRect(-4, -18, 16, 21, 5);
  ctx.fill();
  ctx.fillStyle = driverSkin;
  ctx.beginPath();
  ctx.arc(5, -27, 9.5, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = driverHair;
  ctx.beginPath();
  ctx.arc(5, -30, 9.5, Math.PI, 0);
  ctx.fill();

  ctx.fillStyle = "#ffffff";
  ctx.font = "700 11px system-ui, sans-serif";
  ctx.textAlign = "center";
  ctx.fillText(label, 0, -45);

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

function drawSteysyFarewellScene() {
  ctx.fillStyle = "#231c30";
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
  ctx.fillText(
    lang === "es"
      ? "Casa de Steysy · ¡Nos vemos luego!"
      : "Steysy's House · See you later!",
    655,
    152
  );

  ctx.fillStyle = "#333842";
  ctx.fillRect(0, 330, canvas.width, canvas.height - 330);
}

function drawKikoVillaScene() {
  const now = Date.now();

  const nightSky = ctx.createLinearGradient(0, 0, 0, 330);
  nightSky.addColorStop(0, "#12101d");
  nightSky.addColorStop(0.65, "#231924");
  nightSky.addColorStop(1, "#36221b");
  ctx.fillStyle = nightSky;
  ctx.fillRect(0, 0, canvas.width, 330);

  ctx.fillStyle = "#7c4724";
  ctx.fillRect(470, 125, 410, 205);

  ctx.strokeStyle = "#562f16";
  ctx.lineWidth = 2;
  for (let wy = 142; wy < 328; wy += 16) {
    ctx.beginPath();
    ctx.moveTo(470, wy);
    ctx.lineTo(880, wy);
    ctx.stroke();
  }

  ctx.fillStyle = "#4a2711";
  ctx.fillRect(470, 125, 16, 205);
  ctx.fillRect(665, 125, 16, 205);
  ctx.fillRect(864, 125, 16, 205);

  ctx.fillStyle = "#3b1e0c";
  ctx.beginPath();
  ctx.moveTo(445, 125);
  ctx.lineTo(675, 58);
  ctx.lineTo(905, 125);
  ctx.closePath();
  ctx.fill();

  ctx.fillStyle = "#fde68a";
  ctx.font = "800 13px system-ui, sans-serif";
  ctx.textAlign = "center";
  ctx.fillText(
    lang === "es" ? "VILLA DE KIKO · MADERA, LUCES Y BACHATA ♪" : "KIKO'S WOODEN VILLA · LIGHTS & BACHATA ♪",
    675,
    112
  );

  const woodFloor = ctx.createLinearGradient(0, 330, 0, canvas.height);
  woodFloor.addColorStop(0, "#5c3419");
  woodFloor.addColorStop(1, "#3b200e");
  ctx.fillStyle = woodFloor;
  ctx.fillRect(0, 330, canvas.width, canvas.height - 330);

  ctx.strokeStyle = "rgba(24, 12, 5, 0.55)";
  ctx.lineWidth = 2;
  for (let fy = 348; fy < canvas.height; fy += 20) {
    ctx.beginPath();
    ctx.moveTo(0, fy);
    ctx.lineTo(canvas.width, fy);
    ctx.stroke();
  }

  ctx.fillStyle = "#4a2711";
  ctx.beginPath();
  ctx.roundRect(375, 378, 220, 74, 14);
  ctx.fill();
  ctx.strokeStyle = "#a16237";
  ctx.lineWidth = 3;
  ctx.strokeRect(375, 378, 220, 74);

  if (!villaState.ateChicken) {
    [420, 485, 550].forEach((px) => {
      ctx.fillStyle = "#f8fafc";
      ctx.beginPath();
      ctx.ellipse(px, 415, 16, 9, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = "#d97706";
      ctx.beginPath();
      ctx.ellipse(px, 413, 10, 5.5, 0, 0, Math.PI * 2);
      ctx.fill();
    });
  } else {
    drawDominoTileWithPips(455, 401, 44, 24, 4, 6, false);
  }

  ctx.strokeStyle = "#fde68a";
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(30, 42);
  ctx.quadraticCurveTo(canvas.width / 2, 92, canvas.width - 30, 42);
  ctx.stroke();

  const bulbColors = ["#fde047", "#fdba74", "#fef08a", "#fb923c"];
  for (let i = 1; i <= 15; i++) {
    const u = i / 16;
    const bx = 30 + u * (canvas.width - 60);
    const by =
      (1 - u) * (1 - u) * 42 +
      2 * (1 - u) * u * 92 +
      u * u * 42;
    const pulse = 0.75 + 0.25 * Math.sin(now * 0.004 + i * 0.9);
    const color = bulbColors[i % bulbColors.length];

    const glow = ctx.createRadialGradient(bx, by + 6, 1, bx, by + 6, 22 * pulse);
    glow.addColorStop(0, "rgba(254, 240, 138, 0.65)");
    glow.addColorStop(1, "rgba(254, 240, 138, 0)");
    ctx.fillStyle = glow;
    ctx.beginPath();
    ctx.arc(bx, by + 6, 22 * pulse, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = color;
    ctx.beginPath();
    ctx.arc(bx, by + 6, 4.5, 0, Math.PI * 2);
    ctx.fill();
  }

  if (villaState.chickenBannerTimer > 0) {
    ctx.fillStyle = "#fde68a";
    ctx.font = "800 14px system-ui, sans-serif";
    ctx.textAlign = "center";
    ctx.fillText(
      lang === "es"
        ? "¡Pollo comido! Habla con Nammigris para jugar dominó."
        : "Chicken eaten! Talk to Nammigris to play dominoes.",
      canvas.width / 2,
      138
    );
  }
}

function drawWrappedSermonBox(text, partSecsLeft, totalSecsLeft, idx, total) {
  ctx.save();
  ctx.fillStyle = "rgba(15, 23, 42, 0.88)";
  ctx.beginPath();
  ctx.roundRect(70, 44, canvas.width - 140, 108, 12);
  ctx.fill();
  ctx.strokeStyle = "#d97706";
  ctx.lineWidth = 2;
  ctx.strokeRect(70, 44, canvas.width - 140, 108);

  ctx.fillStyle = "#fde68a";
  ctx.font = "800 12px system-ui, sans-serif";
  ctx.textAlign = "center";
  ctx.fillText(
    lang === "es"
      ? `EL PADRE · PARTE ${idx + 1}/${total} (${partSecsLeft}s parte · ${totalSecsLeft}s total)`
      : `THE PRIEST · PART ${idx + 1}/${total} (${partSecsLeft}s part · ${totalSecsLeft}s total)`,
    canvas.width / 2,
    64
  );

  ctx.fillStyle = "#f8fafc";
  ctx.font = "600 12.5px system-ui, sans-serif";
  const maxW = canvas.width - 175;
  const words = text.split(" ");
  let line = "";
  let y = 84;
  for (let i = 0; i < words.length; i++) {
    const test = line ? `${line} ${words[i]}` : words[i];
    if (ctx.measureText(test).width > maxW) {
      ctx.fillText(line, canvas.width / 2, y);
      line = words[i];
      y += 16;
    } else {
      line = test;
    }
  }
  if (line) {
    ctx.fillText(line, canvas.width / 2, y);
  }
  ctx.restore();
}

function drawChurchMassScene() {
  ctx.fillStyle = "#f8fafc";
  ctx.fillRect(0, 0, canvas.width, 320);

  ctx.strokeStyle = "#cbd5e1";
  ctx.lineWidth = 3;
  [175, 480, 785].forEach((ax) => {
    ctx.beginPath();
    ctx.arc(ax, 155, 58, Math.PI, 0);
    ctx.lineTo(ax + 58, 290);
    ctx.moveTo(ax - 58, 155);
    ctx.lineTo(ax - 58, 290);
    ctx.stroke();
  });

  ctx.fillStyle = "#e2e8f0";
  ctx.fillRect(365, 182, 230, 128);
  ctx.fillStyle = "#d9a066";
  ctx.beginPath();
  ctx.roundRect(410, 242, 140, 48, 6);
  ctx.fill();
  ctx.strokeStyle = "#b47b44";
  ctx.lineWidth = 2;
  ctx.strokeRect(410, 242, 140, 48);

  ctx.fillStyle = "#eab308";
  ctx.fillRect(475, 174, 10, 38);
  ctx.fillRect(463, 185, 34, 9);

  const preachPulse = Math.sin(Date.now() * 0.008);
  const armWave = preachPulse * 0.35;

  ctx.save();
  ctx.translate(480, 228);

  ctx.fillStyle = "#f8fafc";
  ctx.beginPath();
  ctx.roundRect(-12, -10, 24, 28, 6);
  ctx.fill();
  ctx.strokeStyle = "#94a3b8";
  ctx.lineWidth = 1.5;
  ctx.stroke();

  ctx.fillStyle = "#b45309";
  ctx.fillRect(-5, -10, 10, 24);

  ctx.save();
  ctx.translate(12, -4);
  ctx.rotate(armWave);
  ctx.strokeStyle = "#d59868";
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.moveTo(0, 0);
  ctx.lineTo(12, -8);
  ctx.stroke();
  ctx.restore();

  ctx.fillStyle = "#d59868";
  ctx.beginPath();
  ctx.arc(0, -21, 11, 0, Math.PI * 2);
  ctx.fill();

  ctx.fillStyle = "#334155";
  ctx.beginPath();
  ctx.arc(0, -24, 11, Math.PI, 0);
  ctx.fill();

  if (!massState.preachingDone) {
    ctx.strokeStyle = "rgba(180, 83, 9, 0.45)";
    ctx.lineWidth = 2;
    const waveR = 14 + ((Date.now() * 0.025) % 16);
    ctx.beginPath();
    ctx.arc(24, -14, waveR, -0.6, 0.6);
    ctx.stroke();
  }

  ctx.restore();

  ctx.fillStyle = "#e5e7eb";
  ctx.fillRect(0, 310, canvas.width, canvas.height - 310);

  const pewCoords = [
    { x: 95, y: 376, w: 365 },
    { x: 525, y: 376, w: 260 },
    { x: 95, y: 458, w: 365 },
    { x: 525, y: 458, w: 260 }
  ];

  pewCoords.forEach((pew) => {
    ctx.fillStyle = "#e0ac73";
    ctx.beginPath();
    ctx.roundRect(pew.x, pew.y - 16, pew.w, 12, 4);
    ctx.fill();
    ctx.strokeStyle = "#b8824a";
    ctx.lineWidth = 1.5;
    ctx.strokeRect(pew.x, pew.y - 16, pew.w, 12);

    ctx.fillStyle = "#cfa068";
    ctx.beginPath();
    ctx.roundRect(pew.x - 4, pew.y - 4, pew.w + 8, 12, 4);
    ctx.fill();
  });

  if (!massState.preachingDone) {
    const elapsed = Math.max(0, massState.preachingDuration - massState.preachingTimer);
    const { index: idx, partRemainingFrames } = getSermonPartAtElapsed(elapsed);
    const partSecsLeft = Math.max(1, Math.ceil(partRemainingFrames / 60));
    const totalSecsLeft = Math.max(1, Math.ceil(massState.preachingTimer / 60));
    const currentLine = MASS_SERMON_LINES[idx][lang] || MASS_SERMON_LINES[idx].es;
    drawWrappedSermonBox(currentLine, partSecsLeft, totalSecsLeft, idx, MASS_SERMON_LINES.length);
  } else if (massState.dismissalAnimActive) {
    ctx.fillStyle = "#1e3a8a";
    ctx.font = "800 14px system-ui, sans-serif";
    ctx.textAlign = "center";
    ctx.fillText(
      lang === "es"
        ? "El Padre da por finalizada la misa... ¡Vamos al patio a comer galletas y leche con chocolate!"
        : "The priest brings Mass to a close... Let's head to the yard for cookies and chocolate milk!",
      canvas.width / 2,
      128
    );
  }
}

function drawPatioTitoInviteScene() {
  ctx.fillStyle = "#1d3557";
  ctx.fillRect(0, 0, canvas.width, 320);

  ctx.fillStyle = "#4d7c0f";
  ctx.fillRect(0, 320, canvas.width, canvas.height - 320);

  ctx.fillStyle = "#78350f";
  ctx.beginPath();
  ctx.roundRect(380, 385, 200, 56, 10);
  ctx.fill();

  ctx.fillStyle = "#d97706";
  ctx.beginPath();
  ctx.arc(430, 412, 11, 0, Math.PI * 2);
  ctx.arc(455, 415, 11, 0, Math.PI * 2);
  ctx.fill();

  [505, 540].forEach((gx) => {
    ctx.fillStyle = "#e2e8f0";
    ctx.fillRect(gx - 8, 396, 16, 22);
    ctx.fillStyle = "#5c2c16";
    ctx.fillRect(gx - 6, 401, 12, 15);
  });

  ctx.fillStyle = "#fde68a";
  ctx.font = "800 14px system-ui, sans-serif";
  ctx.textAlign = "center";
  ctx.fillText(
    "EL PATIO · GALLETAS CON LECHE CON CHOCOLATE · INVITACIÓN DE TITO",
    canvas.width / 2,
    85
  );
}

function drawVillaTreeAndFlowers(tx, ty, flowerColors = ["#f472b6", "#facc15", "#fb7185"]) {
  ctx.fillStyle = "#78350f";
  ctx.fillRect(tx - 6, ty - 28, 12, 30);
  ctx.fillStyle = "#15803d";
  ctx.beginPath();
  ctx.arc(tx, ty - 42, 24, 0, Math.PI * 2);
  ctx.arc(tx - 15, ty - 34, 17, 0, Math.PI * 2);
  ctx.arc(tx + 15, ty - 34, 17, 0, Math.PI * 2);
  ctx.fill();

  flowerColors.forEach((col, i) => {
    const fx = tx - 22 + i * 16;
    const fy = ty + 4 + (i % 2) * 4;
    ctx.fillStyle = col;
    ctx.beginPath();
    ctx.arc(fx, fy, 4.2, 0, Math.PI * 2);
    ctx.fill();
  });
}

function drawTitoWoodenHouseRight(hx, hy) {
  ctx.save();
  ctx.fillStyle = "#854d27";
  ctx.fillRect(hx, hy, 185, 125);

  ctx.strokeStyle = "#5c2f12";
  ctx.lineWidth = 2;
  for (let ly = hy + 14; ly < hy + 125; ly += 14) {
    ctx.beginPath();
    ctx.moveTo(hx, ly);
    ctx.lineTo(hx + 185, ly);
    ctx.stroke();
  }

  ctx.fillStyle = "#4a250e";
  ctx.beginPath();
  ctx.moveTo(hx - 14, hy);
  ctx.lineTo(hx + 92, hy - 54);
  ctx.lineTo(hx + 199, hy);
  ctx.closePath();
  ctx.fill();

  ctx.fillStyle = "#3b1d0a";
  ctx.fillRect(hx + 24, hy + 52, 34, 73);
  ctx.fillStyle = "#bae6fd";
  ctx.fillRect(hx + 84, hy + 34, 34, 30);
  ctx.fillRect(hx + 132, hy + 34, 34, 30);

  ctx.restore();
}

function drawTitoVillaScene() {
  const sky = ctx.createLinearGradient(0, 0, 0, 300);
  sky.addColorStop(0, "#0f172a");
  sky.addColorStop(1, "#0284c7");
  ctx.fillStyle = sky;
  ctx.fillRect(0, 0, canvas.width, 300);

  drawVillaTreeAndFlowers(85, 298, ["#f472b6", "#fde047", "#38bdf8"]);
  drawVillaTreeAndFlowers(315, 298, ["#fb7185", "#facc15", "#c084fc"]);
  drawVillaTreeAndFlowers(645, 298, ["#f472b6", "#fde047", "#fb923c"]);

  drawTitoWoodenHouseRight(735, 175);

  const grass = ctx.createLinearGradient(0, 300, 0, canvas.height);
  grass.addColorStop(0, "#4d7c0f");
  grass.addColorStop(1, "#365314");
  ctx.fillStyle = grass;
  ctx.fillRect(0, 300, canvas.width, canvas.height - 300);

  const gardenFlowers = [
    { x: 110, y: 478, c: "#f472b6" },
    { x: 145, y: 492, c: "#facc15" },
    { x: 355, y: 495, c: "#fb7185" },
    { x: 390, y: 508, c: "#38bdf8" },
    { x: 865, y: 465, c: "#f472b6" },
    { x: 905, y: 485, c: "#facc15" }
  ];
  gardenFlowers.forEach((f) => {
    ctx.fillStyle = "#16a34a";
    ctx.fillRect(f.x - 1, f.y, 2, 7);
    ctx.fillStyle = f.c;
    ctx.beginPath();
    ctx.arc(f.x, f.y - 2, 4.5, 0, Math.PI * 2);
    ctx.fill();
  });

  ctx.fillStyle = "#78350f";
  ctx.beginPath();
  ctx.roundRect(225, 382, 140, 52, 8);
  ctx.fill();
  drawDominoTileWithPips(272, 396, 44, 24, 4, 6, false);

  ctx.fillStyle = "#0284c7";
  ctx.beginPath();
  ctx.roundRect(410, 355, 305, 132, 18);
  ctx.fill();
  ctx.strokeStyle = "#bae6fd";
  ctx.lineWidth = 4;
  ctx.strokeRect(410, 355, 305, 132);

  if (titoVillaState.poolTagActive) {
    titoVillaState.swimmers.forEach((sw) => {
      const isTagger = titoVillaState.taggerId === sw.id;
      ctx.fillStyle = sw.color;
      ctx.beginPath();
      ctx.roundRect(sw.x - 14, sw.y - 4, 28, 30, 8);
      ctx.fill();
      ctx.fillStyle = sw.skin;
      ctx.beginPath();
      ctx.arc(sw.x, sw.y - 16, 12, 0, Math.PI * 2);
      ctx.fill();

      ctx.fillStyle = isTagger ? "#fde047" : "#ffffff";
      ctx.font = "700 11px system-ui, sans-serif";
      ctx.textAlign = "center";
      ctx.fillText(isTagger ? `${sw.name} [TOPADO]` : sw.name, sw.x, sw.y - 34);
    });
  }

  ctx.fillStyle = "#fde68a";
  ctx.font = "800 14px system-ui, sans-serif";
  ctx.textAlign = "center";
  ctx.fillText(
    "VILLA DE TITO · CASA DE MADERA, FLORES Y ÁRBOLES · DOMINÓ · PISCINA",
    canvas.width / 2,
    72
  );
}

function drawDrivingCrvInterior(progress, modeLabel, speedKmh, secondsLeft, romanticQuote, showRosesInsideCar) {
  const sky = ctx.createLinearGradient(0, 0, 0, 275);
  sky.addColorStop(0, "#0f172a");
  sky.addColorStop(1, "#334155");
  ctx.fillStyle = sky;
  ctx.fillRect(0, 0, canvas.width, 275);

  const roadScroll = (Date.now() * (0.45 + progress * 0.75)) % 140;
  ctx.fillStyle = "#1e293b";
  ctx.fillRect(0, 195, canvas.width, 85);

  ctx.strokeStyle = "#facc15";
  ctx.lineWidth = 3;
  ctx.setLineDash([32, 24]);
  ctx.lineDashOffset = -roadScroll;
  ctx.beginPath();
  ctx.moveTo(0, 238);
  ctx.lineTo(canvas.width, 238);
  ctx.stroke();
  ctx.setLineDash([]);

  for (let x = -140; x < canvas.width + 140; x += 140) {
    const px = x - roadScroll;
    ctx.fillStyle = "#15803d";
    ctx.beginPath();
    ctx.arc(px + 40, 178, 18, 0, Math.PI * 2);
    ctx.fill();
  }

  const carX = 95 + progress * 655;
  drawBlackCrv(carX, 204, 0.85);

  ctx.fillStyle = "#090d16";
  ctx.fillRect(0, 275, canvas.width, canvas.height - 275);
  ctx.fillStyle = "#1e293b";
  ctx.fillRect(55, 290, canvas.width - 110, 185);

  drawPerson(
    {
      x: 345,
      y: 382,
      skin: player.skin,
      hair: player.hair,
      shirt: player.shirt
    },
    lang === "es" ? "Tú (Conduciendo)" : "You (Driving)",
    false,
    true,
    false,
    true
  );

  drawPerson(
    {
      x: 595,
      y: 382,
      skin: "#ffe2ce",
      hair: "#e5be53",
      shirt: "#24324d"
    },
    "Nammigris",
    false,
    true,
    false,
    true
  );

  if (showRosesInsideCar) {
    drawRedRosesBouquet(565, 398);
  }

  if (romanticQuote) {
    ctx.strokeStyle = "#fda4af";
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.moveTo(362, 392);
    ctx.quadraticCurveTo(470, 382, 578, 392);
    ctx.stroke();

    ctx.fillStyle = "#fbcfe8";
    ctx.font = "italic 700 13px system-ui, sans-serif";
    ctx.textAlign = "center";
    ctx.fillText(
      lang === "es"
        ? "♪ Vuelta en la autovía con hip hop mientras se baja el helado ♪"
        : "♪ Highway drive with hip hop while the ice cream settles ♪",
      canvas.width / 2,
      348
    );

    ctx.fillStyle = "#fde68a";
    ctx.font = "700 13px system-ui, sans-serif";
    ctx.fillText(romanticQuote, canvas.width / 2, 462);
  }

  ctx.fillStyle = "#fde68a";
  ctx.font = "800 14.5px system-ui, sans-serif";
  ctx.textAlign = "center";
  ctx.fillText(
    `${modeLabel} · ${speedKmh} km/h · ${Math.max(1, Math.ceil(secondsLeft))}s`,
    canvas.width / 2,
    52
  );

  if (audioBlockedByBrowser) {
    ctx.fillStyle = "#bae6fd";
    ctx.font = "700 12px system-ui, sans-serif";
    ctx.fillText(
      lang === "es"
        ? "Haz clic en el lienzo para activar la música de fondo"
        : "Click the canvas to enable background music",
      canvas.width / 2,
      74
    );
  }
}

function drawOct4DateScene() {
  if (oct4State.phase === "drive-to-bon") {
    const progress = Math.min(1, oct4State.bonDriveElapsed / OCT4_BON_DRIVE_SECONDS);
    drawDrivingCrvInterior(
      progress,
      lang === "es"
        ? "RUMBO A HELADOS BON · 'YO SÉ' (YAN BLOCK Y TORRES)"
        : "TO HELADOS BON · 'YO SÉ' (YAN BLOCK & TORRES)",
      65,
      OCT4_BON_DRIVE_SECONDS - oct4State.bonDriveElapsed,
      null,
      oct4State.gaveRoses
    );
    return;
  }

  if (oct4State.phase === "drive-highway-bk") {
    const progress = Math.min(1, oct4State.highwayDriveElapsed / OCT4_HIGHWAY_BK_DRIVE_SECONDS);
    const speedKmh = Math.min(180, Math.round(70 + progress * 110));
    const feelingLine =
      lang === "es"
        ? "Vuelta por la autovía con hip hop de fondo mientras se nos baja el helado antes de Burger King."
        : "Highway loop with hip hop in the background while our ice cream settles before Burger King.";
    drawDrivingCrvInterior(
      progress,
      lang === "es" ? "VUELTA EN LA AUTOVÍA · HIP HOP (MÍN. 20S)" : "HIGHWAY LOOP · HIP HOP (MIN. 20S)",
      speedKmh,
      OCT4_HIGHWAY_BK_DRIVE_SECONDS - oct4State.highwayDriveElapsed,
      feelingLine,
      false
    );
    return;
  }

  const isNight = oct4State.phase === "late-return";
  const sky = ctx.createLinearGradient(0, 0, 0, 320);
  if (isNight) {
    sky.addColorStop(0, "#090d16");
    sky.addColorStop(1, "#1e1b4b");
  } else {
    sky.addColorStop(0, "#1e293b");
    sky.addColorStop(1, "#475569");
  }
  ctx.fillStyle = sky;
  ctx.fillRect(0, 0, canvas.width, 320);

  if (oct4State.phase === "rain-house") {
    ctx.fillStyle = "#475569";
    ctx.fillRect(110, 130, 270, 195);
    ctx.fillStyle = "#1e293b";
    ctx.beginPath();
    ctx.moveTo(95, 130);
    ctx.lineTo(245, 76);
    ctx.lineTo(395, 130);
    ctx.closePath();
    ctx.fill();
    ctx.fillStyle = "#3b1d0a";
    ctx.fillRect(218, 240, 44, 85);
    ctx.fillStyle = "#fde68a";
    ctx.font = "700 12px system-ui, sans-serif";
    ctx.textAlign = "center";
    ctx.fillText(lang === "es" ? "Inicio · Lluvia" : "Start · Rain", 245, 114);
  } else if (oct4State.phase === "bon-entrance") {
    ctx.fillStyle = "#334155";
    ctx.fillRect(85, 155, 790, 170);
    ctx.fillStyle = "#facc15";
    ctx.fillRect(365, 125, 245, 42);
    ctx.fillStyle = "#fef08a";
    ctx.fillRect(380, 167, 215, 158);
    ctx.strokeStyle = "#ca8a04";
    ctx.lineWidth = 3;
    ctx.strokeRect(365, 125, 245, 200);

    ctx.fillStyle = "#854d0e";
    ctx.font = "800 16px system-ui, sans-serif";
    ctx.textAlign = "center";
    ctx.fillText("HELADOS BON", 487, 152);
    ctx.fillStyle = "#92400e";
    ctx.font = "700 11.5px system-ui, sans-serif";
    ctx.fillText(
      lang === "es" ? "¡Buenas! ¿Quieren probar el sabor de temporada?" : "Welcome! Try the seasonal flavor?",
      487,
      192
    );
  } else if (oct4State.phase === "bon-upstairs") {
    ctx.fillStyle = "#fef9c3";
    ctx.fillRect(140, 120, 680, 205);
    ctx.strokeStyle = "#eab308";
    ctx.lineWidth = 3;
    ctx.strokeRect(140, 120, 680, 205);

    ctx.fillStyle = "#854d0e";
    ctx.font = "800 14.5px system-ui, sans-serif";
    ctx.textAlign = "center";
    ctx.fillText(
      lang === "es"
        ? "2DA Y ÚLTIMA PLANTA · FRENTE A FRENTE"
        : "2ND & TOP FLOOR · FACE-TO-FACE",
      480,
      148
    );

    ctx.fillStyle = "#78350f";
    ctx.beginPath();
    ctx.roundRect(435, 385, 120, 44, 8);
    ctx.fill();

    ctx.fillStyle = "#f43f5e";
    ctx.beginPath();
    ctx.arc(465, 381, 6, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = "#1e293b";
    ctx.beginPath();
    ctx.arc(473, 382, 5, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = "#16a34a";
    ctx.beginPath();
    ctx.arc(518, 381, 6, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = "#d97706";
    ctx.beginPath();
    ctx.arc(526, 382, 6, 0, Math.PI * 2);
    ctx.fill();
  } else if (oct4State.phase === "burger-king") {
    ctx.fillStyle = "#7c2d12";
    ctx.fillRect(350, 120, 275, 44);
    ctx.fillStyle = "#fffbeb";
    ctx.fillRect(365, 164, 245, 161);
    ctx.strokeStyle = "#b45309";
    ctx.lineWidth = 3;
    ctx.strokeRect(350, 120, 275, 205);

    ctx.fillStyle = "#fde68a";
    ctx.font = "800 16px system-ui, sans-serif";
    ctx.textAlign = "center";
    ctx.fillText("BURGER KING", 487, 148);
    ctx.fillStyle = "#9a3412";
    ctx.font = "700 12px system-ui, sans-serif";
    ctx.fillText(
      lang === "es" ? "2 Número 9 + 1 King Mix de Oreo" : "2 #9s + 1 Oreo King Mix",
      487,
      192
    );
  } else if (isNight) {
    ctx.fillStyle = "#475569";
    ctx.fillRect(110, 130, 270, 195);
    ctx.fillStyle = "#1e293b";
    ctx.beginPath();
    ctx.moveTo(95, 130);
    ctx.lineTo(245, 76);
    ctx.lineTo(395, 130);
    ctx.closePath();
    ctx.fill();
    ctx.fillStyle = "#3b1d0a";
    ctx.fillRect(218, 240, 44, 85);
    ctx.fillStyle = "#fde68a";
    ctx.font = "700 12px system-ui, sans-serif";
    ctx.textAlign = "center";
    ctx.fillText(lang === "es" ? "Steysy y Tío" : "Steysy & Uncle", 245, 114);

    ctx.fillStyle = "#334155";
    ctx.fillRect(520, 145, 360, 180);
    ctx.fillStyle = "#0f172a";
    ctx.beginPath();
    ctx.moveTo(505, 145);
    ctx.lineTo(700, 92);
    ctx.lineTo(895, 145);
    ctx.closePath();
    ctx.fill();
    ctx.fillStyle = "#93c5fd";
    ctx.fillText(
      lang === "es" ? "Chabe, Nammigris y Junior (Risas)" : "Chabe, Nammigris & Junior (Laughs)",
      700,
      132
    );
  }

  ctx.fillStyle = "#29303d";
  ctx.fillRect(0, 325, canvas.width, canvas.height - 325);

  if (oct4State.phase === "rain-house") {
    const t = Date.now() * 0.35;
    ctx.strokeStyle = "rgba(186, 230, 253, 0.55)";
    ctx.lineWidth = 1.6;
    for (let i = 0; i < 65; i++) {
      const rx = ((i * 53 + t * 0.45) % canvas.width);
      const ry = ((i * 37 + t * 1.4) % 330);
      ctx.beginPath();
      ctx.moveTo(rx, ry);
      ctx.lineTo(rx - 5, ry + 14);
      ctx.stroke();
    }
  }

  ctx.fillStyle = "#fde68a";
  ctx.font = "800 13px system-ui, sans-serif";
  ctx.textAlign = "center";
  const banner =
    oct4State.phase === "rain-house"
      ? lang === "es"
        ? "LLUVIA · LISTOS PARA IR A HELADOS BON (MÍN. 20S CON 'YO SÉ')"
        : "RAIN · READY FOR HELADOS BON (MIN. 20S WITH 'YO SÉ')"
      : oct4State.phase === "bon-entrance"
        ? lang === "es"
          ? "HELADOS BON · SABOR DE TEMPORADA · PEDIDOS"
          : "HELADOS BON · SEASONAL FLAVOR · ORDERS"
        : oct4State.phase === "bon-upstairs"
          ? lang === "es"
            ? "2DA Y ÚLTIMA PLANTA · COMIENDO FRENTE A FRENTE"
            : "2ND & TOP FLOOR · EATING FACE-TO-FACE"
          : oct4State.phase === "burger-king"
            ? lang === "es"
              ? "BURGER KING · 2 NÚMERO 9 + 1 KING MIX DE OREO"
              : "BURGER KING · 2 #9S + 1 OREO KING MIX"
            : lang === "es"
              ? "REGRESO · TÍO SE ACERCA A STEYSY · NAMMIGRIS HACE CARAS A JUNIOR (RÍE)"
              : "RETURN · UNCLE APPROACHES STEYSY · NAMMIGRIS MAKES FACES AT JUNIOR (LAUGHS)";
  ctx.fillText(banner, canvas.width / 2, 54);
}

function drawRiverDayScene() {
  const p = riverDayState.introProgress;
  const isBadRoadPhase = !riverDayState.introDone && p >= 0.45;
  const scroll = !riverDayState.introDone ? (Date.now() * 0.25) % 160 : 0;

  const sky = ctx.createLinearGradient(0, 0, 0, 190);
  sky.addColorStop(0, "#1e3a5f");
  sky.addColorStop(1, "#60a5fa");
  ctx.fillStyle = sky;
  ctx.fillRect(0, 0, canvas.width, 190);

  for (let x = -160; x < canvas.width + 160; x += 160) {
    const px = x - scroll;
    ctx.fillStyle = "#78350f";
    ctx.fillRect(px + 28, 132, 8, 28);
    ctx.fillStyle = "#16a34a";
    ctx.beginPath();
    ctx.arc(px + 32, 122, 20, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = "#f8fafc";
    ctx.fillRect(px + 78, 124, 38, 34);
    ctx.fillStyle = "#b91c1c";
    ctx.beginPath();
    ctx.moveTo(px + 74, 124);
    ctx.lineTo(px + 97, 106);
    ctx.lineTo(px + 120, 124);
    ctx.closePath();
    ctx.fill();
  }

  const water = ctx.createLinearGradient(0, 160, 0, 275);
  water.addColorStop(0, "#0284c7");
  water.addColorStop(1, "#0369a1");
  ctx.fillStyle = water;
  ctx.fillRect(0, 160, canvas.width, 115);

  const ripple = Math.sin(Date.now() * 0.003) * 8;
  ctx.strokeStyle = "rgba(224, 242, 254, 0.35)";
  ctx.lineWidth = 2;
  for (let y = 182; y < 262; y += 24) {
    for (let x = 40; x < canvas.width - 40; x += 110) {
      ctx.beginPath();
      ctx.moveTo(x + ripple, y);
      ctx.quadraticCurveTo(x + ripple + 18, y - 4, x + ripple + 36, y);
      ctx.stroke();
    }
  }

  if (!isBadRoadPhase) {
    ctx.fillStyle = "#293241";
    ctx.fillRect(0, 275, canvas.width, canvas.height - 275);
    ctx.strokeStyle = "#facc15";
    ctx.lineWidth = 3;
    ctx.setLineDash([36, 36]);
    ctx.lineDashOffset = -scroll * 1.4;
    ctx.beginPath();
    ctx.moveTo(0, 385);
    ctx.lineTo(canvas.width, 385);
    ctx.stroke();
    ctx.setLineDash([]);
  } else {
    ctx.fillStyle = "#5c4938";
    ctx.fillRect(0, 275, canvas.width, canvas.height - 275);
    ctx.fillStyle = "#3b2c1e";
    for (let x = -120; x < canvas.width + 120; x += 120) {
      const bx = x - scroll * 1.2;
      ctx.beginPath();
      ctx.ellipse(bx + 35, 355, 22, 8, 0, 0, Math.PI * 2);
      ctx.ellipse(bx + 88, 435, 28, 10, 0, 0, Math.PI * 2);
      ctx.fill();
    }
  }

  if (!riverDayState.introDone) {
    const suvX = -110 + p * 540;
    const bikesX = -40 + p * 840;
    const overtakeFactor = Math.max(0, Math.min(1, (p - 0.45) / 0.55));
    const liftY = Math.sin(overtakeFactor * Math.PI) * 34;
    const ianWheelie = overtakeFactor > 0.15 && overtakeFactor < 0.9 ? -0.26 : 0;

    drawSmallSuv(suvX, 345, 0.95);
    drawMotoPaired(
      bikesX,
      336 - liftY,
      "#16a34a",
      "#181c26",
      "#4a3728",
      "#d59868",
      null,
      null,
      null,
      "Tú (Verde)",
      0
    );
    drawMotoPaired(
      bikesX - 66,
      358 - liftY * 0.75,
      "#111827",
      "#1f2937",
      "#1e1b18",
      "#c48456",
      null,
      null,
      null,
      "Chiquito (Negra)",
      0
    );
    drawMotoPaired(
      bikesX - 132,
      380 - liftY * 0.5,
      "#2563eb",
      "#172554",
      "#231f1e",
      "#c98b5b",
      null,
      null,
      null,
      "Ian (Azul · ¡Goma!)",
      ianWheelie
    );

    ctx.fillStyle = "#fde68a";
    ctx.font = "800 16px system-ui, sans-serif";
    ctx.textAlign = "center";
    ctx.fillText(
      lang === "es"
        ? isBadRoadPhase
          ? "¡Up! Calle mala, rebasando y Ian levantando goma..."
          : "Pasando por árboles, casitas y asfalto rumbo al río..."
        : isBadRoadPhase
          ? "Up! Bad road, passing & Ian popping a wheelie..."
          : "Passing trees, houses & paved road toward the river...",
      canvas.width / 2,
      78
    );
    return;
  }

  if (riverDayState.uncleAwayTimer > 0) {
    ctx.fillStyle = "#fde68a";
    ctx.font = "800 18px system-ui, sans-serif";
    ctx.textAlign = "center";
    ctx.fillText("Tun tun tun tun tun...", 240, 315);
  }

  if (riverSplashTimer > 0) {
    const r = ((60 - riverSplashTimer) % 24) + 12;
    ctx.strokeStyle = "rgba(186, 230, 253, 0.85)";
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.ellipse(player.x, player.y + 38, r * 1.6, r * 0.55, 0, 0, Math.PI * 2);
    ctx.stroke();
  }
}

function drawMotoRunScene() {
  const t = Date.now() * 0.0022;
  const sky = ctx.createLinearGradient(0, 0, 0, 235);
  sky.addColorStop(0, "#0f172a");
  sky.addColorStop(1, "#334155");
  ctx.fillStyle = sky;
  ctx.fillRect(0, 0, canvas.width, 235);

  const roadScroll = (Date.now() * 0.52) % 90;
  ctx.fillStyle = "#1e293b";
  ctx.fillRect(0, 235, canvas.width, canvas.height - 235);

  ctx.strokeStyle = "#facc15";
  ctx.lineWidth = 4;
  ctx.setLineDash([45, 45]);
  ctx.lineDashOffset = -roadScroll;
  ctx.beginPath();
  ctx.moveTo(0, 355);
  ctx.lineTo(canvas.width, 355);
  ctx.stroke();
  ctx.setLineDash([]);

  oncomingCarsList.forEach((car) => {
    ctx.fillStyle = "rgba(0,0,0,0.35)";
    ctx.beginPath();
    ctx.ellipse(car.x + car.w / 2, car.y + car.h + 4, car.w / 2, 7, 0, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = car.color;
    ctx.beginPath();
    ctx.roundRect(car.x, car.y, car.w, car.h, 8);
    ctx.fill();

    ctx.fillStyle = "rgba(255,255,255,0.28)";
    ctx.fillRect(car.x + 12, car.y + 6, car.w - 24, 11);

    ctx.fillStyle = "#fef08a";
    ctx.fillRect(car.x - 3, car.y + 6, 5, 8);
    ctx.fillRect(car.x - 3, car.y + car.h - 14, 5, 8);
  });

  const ianBikeX = 335 + Math.sin(t * 1.1) * 65;
  const ianBikeY = 365 + Math.cos(t * 1.6) * 28;
  drawMotoPaired(
    ianBikeX,
    ianBikeY,
    "#2563eb",
    "#172554",
    "#231f1e",
    "#c98b5b",
    "#3b2336",
    "#2c1f18",
    "#d49e76",
    "Ian + Steysy (Azul)",
    0
  );

  const chiquitoBikeX = 215 + Math.cos(t * 1.25) * 60;
  const chiquitoBikeY = 435 + Math.sin(t * 1.4) * 26;
  drawMotoPaired(
    chiquitoBikeX,
    chiquitoBikeY,
    "#111827",
    "#1f2937",
    "#1e1b18",
    "#c48456",
    "#1e222b",
    "#1c1918",
    "#6e442b",
    "Chiquito + Esterling (Negra)",
    0
  );

  drawMotoPaired(
    player.x,
    player.y,
    "#16a34a",
    "#181c26",
    "#4a3728",
    "#d59868",
    "#24324d",
    "#e5be53",
    "#ffe2ce",
    lang === "es" ? "Tú + Nammigris (Verde)" : "You + Nammigris (Green)",
    0
  );

  const secsLeft = Math.max(0, Math.ceil(motoSurvivalTimer));
  ctx.fillStyle = "#fde68a";
  ctx.font = "800 16px system-ui, sans-serif";
  ctx.textAlign = "center";
  ctx.fillText(
    lang === "es"
      ? `¡Up! Esquiva sin chocar (${secsLeft}s) para llegar a casa de Steysy`
      : `Up! Dodge without crashing (${secsLeft}s) to reach Steysy's house`,
    canvas.width / 2,
    78
  );

  if (motoCrashBannerTimer > 0) {
    ctx.fillStyle = "#fca5a5";
    ctx.font = "800 14px system-ui, sans-serif";
    ctx.fillText(
      lang === "es"
        ? "¡Te chocó un carro! Reiniciando los 30s..."
        : "Hit by a car! Resetting the 30s timer...",
      canvas.width / 2,
      104
    );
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

function drawPerson(
  person,
  label,
  isHighlighted,
  canTalk,
  carryingSuitcase = false,
  isSeated = false,
  labelColor = "#ffffff"
) {
  if (person.hidden) return;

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

  const {
    x,
    y,
    skin,
    hair,
    shirt,
    shirtOutline,
    hasBlackBackpack,
    hasBlackBeard,
    isChild,
    childScale,
    tallScale
  } = person;
  const scale = isChild ? childScale || 0.72 : tallScale || 1;
  const torsoHeight = isSeated ? 28 : 44;

  ctx.save();
  ctx.translate(x, y);
  ctx.scale(scale, scale);

  if (isSeated) {
    ctx.fillStyle = "#cfa068";
    ctx.beginPath();
    ctx.roundRect(-18, 12, 36, 12, 4);
    ctx.fill();
  }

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
  ctx.roundRect(-16, -4, 32, torsoHeight, 9);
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

  if (hair) {
    ctx.fillStyle = hair;
    ctx.beginPath();
    ctx.arc(0, -24, 16, Math.PI, 0);
    ctx.fill();
  }

  if (person.id === "nammi-oct4" && oct4State.phase === "late-return") {
    const faceTick = Math.floor(Date.now() / 320) % 2;
    ctx.fillStyle = "#0f172a";
    if (faceTick === 0) {
      ctx.fillRect(-7, -23, 4, 2);
      ctx.fillRect(3, -25, 4, 4);
      ctx.fillStyle = "#e11d48";
      ctx.beginPath();
      ctx.arc(0, -14, 3.5, 0, Math.PI * 2);
      ctx.fill();
    } else {
      ctx.fillRect(-7, -25, 4, 4);
      ctx.fillRect(3, -23, 4, 2);
      ctx.strokeStyle = "#be123c";
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.arc(0, -15, 4, 0, Math.PI);
      ctx.stroke();
    }
  } else if (person.id === "junior-oct4" && oct4State.phase === "late-return") {
    const laughBounce = Math.abs(Math.sin(Date.now() * 0.014)) * 3;
    ctx.fillStyle = "#ffffff";
    ctx.beginPath();
    ctx.arc(0, -15 - laughBounce * 0.2, 4.5, 0, Math.PI);
    ctx.fill();
  }

  if (hasBlackBeard) {
    ctx.fillStyle = "#111318";
    ctx.beginPath();
    ctx.arc(0, -17, 15.5, 0.15, Math.PI - 0.15);
    ctx.fill();
  }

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

  ctx.fillStyle = labelColor;
  ctx.font = "700 13px system-ui, sans-serif";
  ctx.textAlign = "center";
  const labelY = isChild ? y - 36 : tallScale ? y - 56 : y - 50;
  const badge = canTalk ? "" : " · (No habla)";
  ctx.fillText(`${label}${badge}`, x, labelY);
}

/* ================= BUCLE PRINCIPAL ================= */
function updateWorld() {
  const now = performance.now();
  const dt = Math.min(0.1, (now - (motoLastTickTime || now)) / 1000);
  motoLastTickTime = now;

  if (riverSplashTimer > 0) riverSplashTimer -= 1;
  if (motoCrashBannerTimer > 0) motoCrashBannerTimer -= 1;
  if (villaState.chickenBannerTimer > 0) villaState.chickenBannerTimer -= 1;
  if (gameScreen.classList.contains("hidden")) return;
  if (
    !photoModal.classList.contains("hidden") ||
    !tttModal.classList.contains("hidden") ||
    !c4Modal.classList.contains("hidden")
  ) {
    return;
  }

  if (homeChatOpen) {
    nearbyHint.classList.add("hidden");
    return;
  }

  const scene = scenes[currentSceneIdx];

  if (scene.type === "river-day" && !riverDayState.introDone) {
    riverDayState.introProgress += 0.0013;
    if (riverDayState.introProgress >= 1) {
      riverDayState.introProgress = 1;
      riverDayState.introDone = true;
    }
    nearbyHint.classList.add("hidden");
    return;
  }

  if (scene.type === "oct4-date" && oct4State.phase === "drive-to-bon") {
    oct4State.bonDriveElapsed += dt;
    syncSceneLockUi();
    if (oct4State.bonDriveElapsed >= OCT4_BON_DRIVE_SECONDS) {
      oct4State.bonDriveElapsed = OCT4_BON_DRIVE_SECONDS;
      setOct4Phase("bon-entrance");
    }
    nearbyHint.classList.add("hidden");
    return;
  }

  if (scene.type === "oct4-date" && oct4State.phase === "drive-highway-bk") {
    oct4State.highwayDriveElapsed += dt;
    syncSceneLockUi();
    if (oct4State.highwayDriveElapsed >= OCT4_HIGHWAY_BK_DRIVE_SECONDS) {
      oct4State.highwayDriveElapsed = OCT4_HIGHWAY_BK_DRIVE_SECONDS;
      setOct4Phase("burger-king");
    }
    nearbyHint.classList.add("hidden");
    return;
  }

  if (scene.type === "oct4-date" && oct4State.phase === "late-return" && oct4State.uncleApproachingSteysy) {
    const tio = scene.npcs.find((n) => n.id === "tio-oct4");
    const steysy = scene.npcs.find((n) => n.id === "steysy-oct4");
    if (tio && steysy && !tio.hidden && !steysy.hidden) {
      const targetX = steysy.x + 48;
      if (tio.x > targetX + 1.5) {
        tio.x -= 2.2;
      } else {
        tio.x = targetX;
        oct4State.uncleApproachingSteysy = false;
      }
    }
  }

  if (scene.type === "church-mass" && !massState.preachingDone) {
    massState.preachingTimer -= 1;
    if (massState.preachingTimer <= 0) {
      massState.preachingTimer = 0;
      massState.preachingDone = true;
    }
    nearbyHint.classList.add("hidden");
    return;
  }

  if (scene.type === "church-mass" && massState.dismissalAnimActive) {
    massState.dismissalTimer -= 1;
    if (massState.dismissalTimer <= 0) {
      massState.dismissalAnimActive = false;
      goToPatioTitoInvite();
    }
    nearbyHint.classList.add("hidden");
    return;
  }

  if (dominoState.open && !dominoState.finished) {
    nearbyHint.classList.add("hidden");
    return;
  }

  if (scene.type === "tito-villa" && titoVillaState.poolTagActive) {
    titoVillaState.poolTagTimer -= 1;
    if (titoVillaState.tagCooldown > 0) titoVillaState.tagCooldown -= 1;
    const t = Date.now() * 0.003;
    titoVillaState.swimmers.forEach((sw, i) => {
      if (sw.id === "you") {
        sw.x = player.x;
        sw.y = player.y;
      } else {
        sw.x = 560 + Math.cos(t + i * 1.3) * 115;
        sw.y = 420 + Math.sin(t * 1.2 + i * 1.7) * 42;
      }
      if (titoVillaState.tagCooldown === 0 && sw.id !== titoVillaState.taggerId) {
        const tagger = titoVillaState.swimmers.find((s) => s.id === titoVillaState.taggerId);
        if (tagger && Math.hypot(sw.x - tagger.x, sw.y - tagger.y) < 34) {
          titoVillaState.taggerId = sw.id;
          titoVillaState.tagCooldown = 60;
        }
      }
    });
  }

  if (scene.type === "river-day" && riverDayState.uncleAwayTimer > 0) {
    riverDayState.uncleAwayTimer -= 1;
    const uncle = scene.npcs.find((n) => n.id === "tio-river");
    if (uncle) {
      uncle.x -= 3.2;
      if (uncle.x < -45 || riverDayState.uncleAwayTimer === 0) {
        uncle.hidden = true;
      }
    }
  }

  scene.npcs.forEach((npc) => {
    if (npc.hidden) return;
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

  player.x = Math.max(48, Math.min(canvas.width - 48, player.x));

  if (scene.type === "crossing") {
    player.y = Math.max(195, Math.min(canvas.height - 45, player.y));
  } else if (scene.type === "moto-run") {
    player.y = Math.max(265, Math.min(canvas.height - 55, player.y));
  } else if (scene.type === "kiko-villa" || scene.type === "church-mass") {
    player.y = Math.max(320, Math.min(canvas.height - 48, player.y));
  } else {
    player.y = Math.max(365, Math.min(canvas.height - 52, player.y));
  }

  if (scene.type === "moto-run") {
    motoSurvivalTimer -= dt;
    if (motoSurvivalTimer <= 0) {
      motoSurvivalTimer = 0;
      goToSteysyFarewell();
      return;
    }

    oncomingSpawnCooldown -= 1;
    if (oncomingSpawnCooldown <= 0) {
      spawnOncomingCar();
      oncomingSpawnCooldown = 55 + Math.floor(Math.random() * 35);
    }

    for (let i = oncomingCarsList.length - 1; i >= 0; i--) {
      const car = oncomingCarsList[i];
      car.x -= car.speed;

      const hitX = player.x + 22 > car.x && player.x - 22 < car.x + car.w;
      const hitY = player.y + 16 > car.y && player.y - 24 < car.y + car.h;
      if (hitX && hitY) {
        player.x = 560;
        player.y = 305;
        motoSurvivalTimer = MOTO_SURVIVAL_SECONDS;
        motoCrashBannerTimer = 90;
        oncomingCarsList.splice(i, 1);
        continue;
      }

      if (car.x < -140) {
        oncomingCarsList.splice(i, 1);
      }
    }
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
  else if (scene.type === "river-day") drawRiverDayScene();
  else if (scene.type === "moto-run") drawMotoRunScene();
  else if (scene.type === "steysy-farewell") drawSteysyFarewellScene();
  else if (scene.type === "kiko-villa") drawKikoVillaScene();
  else if (scene.type === "church-mass") drawChurchMassScene();
  else if (scene.type === "patio-tito-invite") drawPatioTitoInviteScene();
  else if (scene.type === "tito-villa") drawTitoVillaScene();
  else if (scene.type === "oct4-date") drawOct4DateScene();
  else drawRandomDayScene();

  if (scene.type === "river-day" && !riverDayState.introDone) {
    return;
  }

  if (isOct4TimedDriveActive()) {
    return;
  }

  if (scene.type !== "moto-run") {
    const near = findNearestNpc();
    const isSeatedScene = scene.type === "kiko-villa" || scene.type === "church-mass";
    const textLabelColor = scene.type === "church-mass" ? "#0f172a" : "#ffffff";
    scene.npcs.forEach((npc) => {
      if (scene.type === "tito-villa" && titoVillaState.poolTagActive) return;
      drawPerson(
        npc,
        npc.name[lang],
        near && near.id === npc.id,
        npc.wantsToTalk,
        false,
        isSeatedScene,
        textLabelColor
      );
    });
  }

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

  if (scene.type !== "moto-run" && !(scene.type === "tito-villa" && titoVillaState.poolTagActive)) {
    const isSeatedPlayer = scene.type === "kiko-villa" || scene.type === "church-mass";
    const playerLabelColor = scene.type === "church-mass" ? "#0f172a" : "#ffffff";
    drawPerson(
      player,
      lang === "es" ? "Tú" : "You",
      false,
      true,
      storyFlags.carryingSuitcase && scene.type === "building",
      isSeatedPlayer,
      playerLabelColor
    );
  }

  drawDominoOverlay();
  drawHomeChatOverlay();
}

function loop() {
  updateWorld();
  renderWorld();
  requestAnimationFrame(loop);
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

btnStartMain.addEventListener("click", () => {
  ensureSynthContext();
  enterGame(0);
});
btnStartSide.addEventListener("click", () => {
  ensureSynthContext();
  enterGame(scenes.length - 1);
});
btnBackMenu.addEventListener("click", returnToMenu);

btnSwitchScene.addEventListener("click", () => {
  if (isOct4TimedDriveActive()) return;
  const nextIdx = (currentSceneIdx + 1) % scenes.length;
  enterGame(nextIdx);
});

btnInteract.addEventListener("click", triggerInteract);

btnCloseDlg.addEventListener("click", () => {
  const scene = scenes[currentSceneIdx];
  if (scene.type === "steysy-farewell" && activeDialogueNpc) {
    farewellState.talkedTo[activeDialogueNpc.id] = true;
    if (checkAllFarewellTalked() && !farewellState.transitionedToKiko) {
      farewellState.transitionedToKiko = true;
      closeDialogue();
      goToKikoVillaNight();
      return;
    }
  }
  closeDialogue();
});

btnNextLine.addEventListener("click", () => {
  const scene = scenes[currentSceneIdx];
  if (
    activeDialogueNpc &&
    activeDialogueNpc.wantsToTalk &&
    activeDialogueNpc.id !== "tio-river" &&
    activeDialogueStep < activeDialogueNpc.dialogue[lang].length - 1
  ) {
    activeDialogueStep += 1;
    renderDialogueBox();
    return;
  }

  if (activeDialogueNpc && activeDialogueNpc.id === "tio-river" && !riverDayState.uncleGone && !riverDayState.uncleReturned) {
    triggerUncleSandTrip();
  }

  if (scene.type === "river-day" && activeDialogueNpc && checkAllRiverTalked() && !riverDayState.unlockedActivities) {
    riverDayState.unlockedActivities = true;
    riverDayState.uncleReturned = true;
    activeDialogueNpc.hidden = false;
    activeDialogueNpc.x = 215;
  }

  if (scene.type === "steysy-farewell" && activeDialogueNpc) {
    farewellState.talkedTo[activeDialogueNpc.id] = true;
    if (checkAllFarewellTalked() && !farewellState.transitionedToKiko) {
      farewellState.transitionedToKiko = true;
      closeDialogue();
      goToKikoVillaNight();
      return;
    }
  }

  closeDialogue();
});

btnActionExtra.addEventListener("click", () => {
  const scene = scenes[currentSceneIdx];
  if (scene.type === "building") {
    closeDialogue();
    storyFlags.photoTaken = true;
    cameraFlash.classList.remove("hidden");
    setTimeout(() => cameraFlash.classList.add("hidden"), 240);
    photoModal.classList.remove("hidden");
  } else if (scene.type === "car-interior") {
    openTttModal();
  } else if (scene.type === "river-day" && riverDayState.unlockedActivities) {
    closeDialogue();
    riverSplashTimer = 60;
    player.y = 265;
  } else if (scene.type === "kiko-villa") {
    if (activeDialogueNpc && activeDialogueNpc.id === "player-domino-reaction") {
      closeDialogue();
      goToSundayMass();
    } else {
      eatChickenInVilla();
    }
  } else if (scene.type === "church-mass" && checkAllMassTalked()) {
    startMassDismissalAnimation();
  } else if (scene.type === "patio-tito-invite") {
    closeDialogue();
    goToTitoVilla();
  } else if (scene.type === "tito-villa") {
    openDominoMatch("tito");
  } else if (scene.type === "oct4-date") {
    if (oct4State.phase === "rain-house") {
      setOct4Phase("drive-to-bon");
    } else if (oct4State.phase === "bon-entrance") {
      oct4State.triedSeasonalFlavor = true;
      setOct4Phase("bon-upstairs");
    } else if (oct4State.phase === "bon-upstairs") {
      setOct4Phase("bon-upstairs");
    } else if (oct4State.phase === "burger-king") {
      oct4State.orderedAndAteBk9 = true;
      setOct4Phase("late-return");
    } else if (oct4State.phase === "late-return") {
      triggerUncleApproachAndCalmSteysy();
    }
  }
});

btnActionExtra2.addEventListener("click", () => {
  const scene = scenes[currentSceneIdx];
  if (scene.type === "car-interior") {
    openC4Modal();
  } else if (scene.type === "river-day" && riverDayState.unlockedActivities) {
    closeDialogue();
    const motoIdx = scenes.findIndex((s) => s.type === "moto-run");
    if (motoIdx !== -1) enterGame(motoIdx);
  } else if (scene.type === "kiko-villa") {
    openDominoMatch("kiko");
  } else if (scene.type === "tito-villa") {
    if (titoVillaState.lostToCheaters) {
      closeDialogue();
      titoVillaState.poolTagActive = true;
      titoVillaState.poolTagTimer = 900;
      titoVillaState.taggerId = "chiquito";
      player.x = 430;
      player.y = 390;
    } else {
      closeDialogue();
      openHomeChatWithNammigris();
    }
  } else if (scene.type === "oct4-date") {
    if (oct4State.phase === "bon-entrance") {
      setOct4Phase("bon-upstairs");
    } else if (oct4State.phase === "bon-upstairs") {
      setOct4Phase("drive-highway-bk");
    } else if (oct4State.phase === "burger-king") {
      setOct4Phase("late-return");
    }
  }
});

btnClosePhoto.addEventListener("click", () => {
  photoModal.classList.add("hidden");
  storyFlags.carryingSuitcase = true;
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

canvas.addEventListener("click", (ev) => {
  retryBlockedAudioOnGesture();

  if (homeChatOpen) {
    const isLastMsg = homeChatIndex === HOME_CHAT_MESSAGES.length - 1;
    const showNarrator = isLastMsg && homeNarratorRevealed;

    if (showNarrator) {
      const rect = canvas.getBoundingClientRect();
      const clickX = ((ev.clientX - rect.left) / rect.width) * canvas.width;
      const clickY = ((ev.clientY - rect.top) / rect.height) * canvas.height;
      const btnX1 = canvas.width / 2 - 225;
      const btnX2 = canvas.width / 2 + 225;
      const btnY1 = canvas.height - 96;
      const btnY2 = canvas.height - 64;
      if (clickX >= btnX1 && clickX <= btnX2 && clickY >= btnY1 && clickY <= btnY2) {
        homeChatOpen = false;
        homeNarratorRevealed = false;
        goToOct4FirstDate();
        return;
      }
      return;
    }

    if (homeChatIndex < HOME_CHAT_MESSAGES.length - 1) {
      homeChatIndex += 1;
    } else {
      homeNarratorRevealed = true;
    }
    return;
  }

  if (!dominoState.open || dominoState.finished) return;
  const rect = canvas.getBoundingClientRect();
  const cx = ((ev.clientX - rect.left) / rect.width) * canvas.width;
  const cy = ((ev.clientY - rect.top) / rect.height) * canvas.height;

  if (cy >= 212 && cy <= 242) {
    if (cx >= canvas.width / 2 - 220 && cx <= canvas.width / 2 - 90) {
      playSelectedDominoOnSide("left");
      return;
    }
    if (cx >= canvas.width / 2 - 65 && cx <= canvas.width / 2 + 65) {
      playSelectedDominoOnSide("right");
      return;
    }
    if (cx >= canvas.width / 2 + 90 && cx <= canvas.width / 2 + 220) {
      passDominoTurn();
      return;
    }
  }

  const tileW = 64;
  const tileH = 38;
  const gap = 10;
  const handStartX = canvas.width / 2 - (dominoState.hand.length * (tileW + gap)) / 2;
  dominoState.hand.forEach((_, idx) => {
    const tx = handStartX + idx * (tileW + gap);
    const ty = 270;
    if (cx >= tx && cx <= tx + tileW && cy >= ty && cy <= ty + tileH) {
      dominoState.selectedTileIdx = idx;
      dominoState.statusMsg = `Ficha [${idx + 1}] seleccionada.`;
    }
  });
});

window.addEventListener("keydown", (e) => {
  retryBlockedAudioOnGesture();
  const k = e.key.toLowerCase();

  if (homeChatOpen) {
    if (k === "escape") {
      homeChatOpen = false;
      homeNarratorRevealed = false;
      return;
    }
    if (k === "arrowright" || k === "d" || k === "enter") {
      e.preventDefault();
      if (homeChatIndex < HOME_CHAT_MESSAGES.length - 1) {
        homeChatIndex += 1;
      } else {
        homeNarratorRevealed = true;
      }
      return;
    }
    if (k === "arrowleft" || k === "a") {
      e.preventDefault();
      if (homeNarratorRevealed) {
        homeNarratorRevealed = false;
      } else if (homeChatIndex > 0) {
        homeChatIndex -= 1;
      }
      return;
    }
    return;
  }

  if (dominoState.open && !dominoState.finished) {
    if (k === "escape") {
      dominoState.open = false;
      return;
    }
    if (k >= "1" && k <= "7") {
      const idx = parseInt(k, 10) - 1;
      if (idx < dominoState.hand.length) {
        dominoState.selectedTileIdx = idx;
        dominoState.statusMsg = `Ficha [${k}] seleccionada.`;
      }
      return;
    }
    if (k === "a" || k === "arrowleft") {
      e.preventDefault();
      playSelectedDominoOnSide("left");
      return;
    }
    if (k === "d" || k === "arrowright") {
      e.preventDefault();
      playSelectedDominoOnSide("right");
      return;
    }
    if (k === "p") {
      e.preventDefault();
      passDominoTurn();
      return;
    }
    return;
  }

  if (k === "w" || k === "arrowup") moveKeys.up = true;
  if (k === "s" || k === "arrowdown") moveKeys.down = true;
  if (k === "a" || k === "arrowleft") moveKeys.left = true;
  if (k === "d" || k === "arrowright") moveKeys.right = true;
  if (k === "e") {
    if (!gameScreen.classList.contains("hidden")) {
      triggerInteract();
    }
  }
});

window.addEventListener("keyup", (e) => {
  const k = e.key.toLowerCase();
  if (k === "w" || k === "arrowup") moveKeys.up = false;
  if (k === "s" || k === "arrowdown") moveKeys.down = false;
  if (k === "a" || k === "arrowleft") moveKeys.left = false;
  if (k === "d" || k === "arrowright") moveKeys.right = false;
});

applyLanguage();
requestAnimationFrame(loop);