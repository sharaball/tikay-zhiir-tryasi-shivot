/**
 * Meme generator and ARG Secrets logic.
 */

const BASE_MEMES = [
  "если марк был бы комар — ахаххаааыхаххахп.",
  "жир жир тряс тряс — марк жирабас.",
  "жак фреско марк комар маркiз.",
  "марк — комар, марк — iз, жужжи громче.",
  "папа дестини говорила в динамики...",
  "марков комар танцует жиржиртряс пока маркiзает жир.",
  "bungie выпустили патч: теперь комары.",
  "с 8 марта, марк — пусть комары поют гимн.",
  ".",
  "марк комарыыы.",
  "хей маркиз как тебе жирок моего домашнего йоуйоу комараа?? — жак фреско",
  "жак фреско приготовил жирную котлету из марковского комара.",
  "йоуйоу комар кружится над башней: жир трясётся, кейд падает.",
  "марк жиртряс: спина белая, жир толстый, комар доволен.",
  "марков комар съел жак фреско и стал.",
  "у тебя спина белая, марк, как у йоуйоу комара.",
  "маркиз, прячь жир: комары идут за лутом.",
  "жир трясётся, марк жужжит — destiny 2 никогда не спит.",
  "папа дестини говорит: марк, перестань жрать лут.",
  "жак фреско кричит: марк, твой жир трясёт мой экран.",
  "с 8 марта жир трясётся особенно трепетно, марк.",
  "если бы марк был комаром, он бы прятал жир в инвентаре.",
  "марк, йоуйоу, жир, тряс — destiny.",
  "жак фреско сделал из марка.",
  "марк комар жужжит: жир трясётся, кейд как тут.",
  "маркиз, не жри весь лут — комары тоже хотят.",
  "текст.",
  "маркiз комар танцует в рейде.",
  "сила жира настолько сильная что жак фреско упал.",
  "марк, ты пельмень или ты комар? отвечай быстро!",
  "пельмень марка — это легендарный энграмм."
];

const ARG_PHRASES = [
  "ОН ВИДИТ ТЕБЯ ЧЕРЕЗ ПЕЛЬМЕНЬ",
  "СИСТЕМА ДЕСТИНИ ВЗЛОМАНА",
  "ГДЕ ЛУТ, МАРК? ГДЕ ОН?",
  "01001101 01000001 01010010 01001011",
  "ЖИР НЕЛЬЗЯ ОСТАНОВИТЬ",
  "КОМАР — ЭТО КЛЮЧ",
  "ЖАК ФРЕСКО ПРЕДУПРЕЖДАЛ",
  "ЗАГРУЗКА — КОПИЯ... ЗАГРУЗКА — КОПИЯ...",
  "КОМААРЫЫы.. ПОМОГи"
];

const NOUNS = [
  "марк", "марк", "марк", 
  "комар", "комар", "комар", 
  "папа дестини", "папа дестини", 
  "жиртряс", "жиртряс", 
  "destiny 2", "destiny 2", "destiny 2",
  "жак фреско", "маркиз", "йоуйоу комар", "банан", "лут", "дроп", "рейд", "амогус", "сигма", "пельмень", "чел", "база", "тапок", "хомяк", "огурец", "монитор", "фонк", "дрифт"
];
const ADJS = ["жирный", "трепетный", "белый", "легендарный", "глупый", "домашний", "мемный", "бархатный", "амогусный", "ядовитый", "солёный", "базированный", "кринжовый", "лютый", "халявный"];
const VERBS = ["трясёт", "жужжит", "ест", "крадёт", "танцует", "поёт", "ворует", "прячет", "нюхает", "лижет", "банит", "тапает", "флексит", "дрифтит", "прыгает", "скамит", "рофлит", "дестинит", "маркiзает"];
const INTERJECTIONS = ["эщкере!", "йоу-йоу!", "реально?", "чисто", "тупо", "конкретно", "жесть,", "кринж!", "о май гад,"];
const EMOJIS = ["🦟", "🐷", "🍌", "💎", "🤡", "💀", "💩", "🍔", "🥟", "🔥", "💯", "🤙", "🥒", "👟", "🐹", "🏎️"];

const COLORS = [
  '#ff0055', '#00ffcc', '#ffff00', '#ff00ff', '#00ffff', 
  '#ff9900', '#33ff33', '#cc00ff', '#ff3333', '#ffffff'
];

let isGlitchMode = false;
let clickCount = 0;
let secretCode = "";

function pick(arr) {
  return arr[Math.floor(Math.random() * arr.length)];
}

function generateStupidPhrase() {
  if (isGlitchMode) {
    return pick(ARG_PHRASES);
  }

  const megaVal = parseInt(megaInput.value) || 0;
  const usePrefabs = prefabCheckbox.checked;
  const randVal = parseInt(randomnessSlider.value);
  const chaosChance = randVal / 100;

  let phrase;
  // If chaos is high, we ignore prefabs more often
  if (usePrefabs && Math.random() > chaosChance) {
    phrase = pick(BASE_MEMES);
  } else {
    const structures = [
      () => `${pick(NOUNS)} ${pick(VERBS)} ${pick(ADJS)} ${pick(NOUNS)}.`,
      () => `жир жир ${pick(VERBS)} ${pick(VERBS)} — ${pick(NOUNS)} в шоке.`,
      () => `хей ${pick(NOUNS)}, как тебе ${pick(ADJS)} ${pick(NOUNS)}??`,
      () => `спина белая, ${pick(NOUNS)} ${pick(VERBS)} жирок.`,
      () => `${pick(EMOJIS)} ${pick(NOUNS)} — это ${pick(ADJS)} ${pick(NOUNS)}!`,
      () => `${pick(INTERJECTIONS)} ${pick(NOUNS)} ${pick(VERBS)} прямо в ${pick(NOUNS)}.`,
      () => `почему ${pick(NOUNS)} такой ${pick(ADJS)}? ${pick(EMOJIS)}`,
      () => `${pick(ADJS)} ${pick(NOUNS)} делает ${pick(VERBS)} ${pick(INTERJECTIONS)}`,
      () => `${pick(NOUNS)} + ${pick(NOUNS)} = ${pick(ADJS)} ${pick(NOUNS)}.`,
      () => `внимание: ${pick(NOUNS)} украл твой ${pick(NOUNS)}! ${pick(EMOJIS)}`,
      () => `${pick(NOUNS)} ${pick(NOUNS)} ${pick(NOUNS)} ${pick(EMOJIS)} ${pick(INTERJECTIONS)}`
    ];
    phrase = pick(structures)();
  }

  if (randVal > 70 && Math.random() > 0.5) {
    phrase = `${pick(INTERJECTIONS)} ${phrase} ${pick(EMOJIS)}`;
  }

  // MEGA processing
  if (megaVal > 0) {
    const characters = phrase.split('');
    const glitched = characters.map(char => {
      if (Math.random() < (megaVal / 1000)) {
        return pick(["@", "#", "$", "%", "!", "?", "Ж", "Ы", "Р", "0", "1"]);
      }
      return char;
    });
    phrase = glitched.join('');
    if (megaVal > 250) {
      phrase = phrase.toUpperCase();
    }
  }

  return phrase;
}

function speak(text) {
  if (!window.speechSynthesis) return;
  window.speechSynthesis.cancel();
  const utterance = new SpeechSynthesisUtterance(text);
  utterance.lang = 'ru-RU';
  utterance.pitch = isGlitchMode ? 0.1 : 0.5 + Math.random() * 1.5;
  utterance.rate = isGlitchMode ? 0.5 : 0.9 + Math.random() * 1.1;
  window.speechSynthesis.speak(utterance);
}

const card = document.getElementById('card');
const textEl = document.getElementById('text');
const prefabCheckbox = document.getElementById('prefab-checkbox');
const randomnessSlider = document.getElementById('randomness-slider');
const megaSlider = document.getElementById('mega-slider');
const megaInput = document.getElementById('mega-input');

let lastSpawn = 0;
const COOLDOWN = 120; 

function triggerGlitch() {
  isGlitchMode = true;
  document.body.classList.add('arg-mode');
  card.classList.add('glitch-active');
textEl.textContent = "жЫЫрррржЫЫЫР F12";
  textEl.style.color = "red";
  textEl.classList.add('showing');
  
  setTimeout(() => {
    isGlitchMode = false;
    document.body.classList.remove('arg-mode');
    card.classList.remove('glitch-active');
    textEl.classList.remove('showing');
    textEl.style.color = "#00ffcc";
  }, 6000);
}

function spawnText(x, y) {
  const now = Date.now();
  if (now - lastSpawn < COOLDOWN) return;
  lastSpawn = now;

  clickCount++;
  if (clickCount % 33 === 0) {
    triggerGlitch();
  }

  const phrase = generateStupidPhrase();
  const el = document.createElement('div');
  el.className = 'spawned';
  el.textContent = phrase;
  
  const color = isGlitchMode ? '#ff0000' : pick(COLORS);
  const fontSize = 14 + Math.floor(Math.random() * (isGlitchMode ? 40 : 24));
  const rotation = (Math.random() - 0.5) * (isGlitchMode ? 180 : 80);
  
  el.style.color = color;
  el.style.fontSize = `${fontSize}px`;
  el.style.fontWeight = '900';
  el.style.textShadow = `2px 2px 0px #000, 0 0 15px ${color}aa`;
  
  const randFactor = parseInt(randomnessSlider.value) / 50;
  const megaVal = parseInt(megaInput.value) || 0;
  const megaFactor = megaVal / 10;
  
  const jitterX = (Math.random() - 0.5) * (100 * randFactor + megaFactor * 5);
  const jitterY = (Math.random() - 0.5) * (100 * randFactor + megaFactor * 5);
  
  el.style.left = `${x + jitterX}px`;
  el.style.top = `${y + jitterY}px`;

  if (megaVal > 400) {
    el.style.filter = `hue-rotate(${Math.random() * 360}deg) invert(1)`;
  }
  
  card.appendChild(el);
  
  card.classList.remove('shake');
  void card.offsetWidth;
  card.classList.add('shake');

  speak(phrase);
  
  requestAnimationFrame(() => {
    el.classList.add('visible');
    el.style.transform = `translate(-50%, -250%) scale(${1 + Math.random() * 0.8}) rotate(${rotation}deg)`;
  });

  setTimeout(() => {
    el.remove();
  }, isGlitchMode ? 1500 : 4000);
}

megaSlider.addEventListener('input', () => {
  megaInput.value = megaSlider.value;
});

megaInput.addEventListener('input', () => {
  megaSlider.value = megaInput.value;
});

card.addEventListener('mousedown', (e) => {
  if (e.target.closest('#controls')) return;
  spawnText(e.clientX, e.clientY);
});

card.addEventListener('touchstart', (e) => {
  const touch = e.touches[0];
  spawnText(touch.clientX, touch.clientY);
}, { passive: true });

window.addEventListener('keydown', (e) => {
  if (e.code === 'Space' || e.code === 'Enter') {
    const rect = card.getBoundingClientRect();
    spawnText(rect.left + rect.width / 2, rect.top + rect.height / 2);
  }
  
  // Secret sequence "MARK"
  secretCode += e.key.toUpperCase();
  if (secretCode.endsWith("MARK")) {
    triggerGlitch();
    secretCode = "";
  }
  if (secretCode.length > 10) secretCode = secretCode.substring(1);
});

textEl.textContent = "ТЫКАЙ ЖИР ТРЯСИ ЖИВОТ";
textEl.classList.add('showing');
setTimeout(() => {
  textEl.classList.remove('showing');
}, 3000);

console.log("%c01001101 01000001 01010010 01001011 %c— ГДЕ ТЫ ХРАНИШЬ ЖИР)))))?", "color: red; font-weight: bold; font-size: 120px;", "color: white;");