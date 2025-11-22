// Масив питань
const questions = [
  {
    text: "Як ти зазвичай ухвалюєш важливі рішення?",
    options: [
      { emoji: "🔍", text: "Аналізую факти та докази", type: "analytic" },
      { emoji: "🎨", text: "Слухаю інтуїцію та образи", type: "creative" },
      { emoji: "🧭", text: "Орієнтуюся на ціль та вплив", type: "leader" },
      { emoji: "⚙️", text: "Дивлюся, як усе працює як система", type: "engineer" }
    ]
  },
  {
    text: "Що тебе “заряджає” робити більше?",
    options: [
      { emoji: "📊", text: "Чіткі дані, логіка, зрозумілі аргументи", type: "analytic" },
      { emoji: "✨", text: "Натхнення, естетика, нові образи", type: "creative" },
      { emoji: "🚀", text: "Відчуття прогресу й досягнення цілей", type: "leader" },
      { emoji: "🔧", text: "Рішення, які реально працюють у житті", type: "engineer" }
    ]
  },
  {
    text: "Який підхід тобі ближчий?",
    options: [
      { emoji: "🧠", text: "Глибокий аналіз і занурення в тему", type: "analytic" },
      { emoji: "🎭", text: "Творчий експеримент і спроба нового", type: "creative" },
      { emoji: "🏆", text: "Стратегія, план, орієнтир на результат", type: "leader" },
      { emoji: "🔩", text: "Системне вдосконалення того, що вже є", type: "engineer" }
    ]
  },
  {
    text: "Яку роль ти зазвичай займаєш у команді?",
    options: [
      { emoji: "🔍", text: "Той/та, хто розкладає все по полицях", type: "analytic" },
      { emoji: "🎨", text: "Генератор ідей та нестандартних рішень", type: "creative" },
      { emoji: "🧭", text: "Лідер, який задає напрям і приймає рішення", type: "leader" },
      { emoji: "⚙️", text: "Інженер систем: налаштовую, щоб все працювало", type: "engineer" }
    ]
  },
  {
    text: "Що приносить тобі найбільше задоволення в роботі?",
    options: [
      { emoji: "📚", text: "Розуміти складні речі й структурувати їх", type: "analytic" },
      { emoji: "🎨", text: "Створювати щось красиве, цікаве, унікальне", type: "creative" },
      { emoji: "🏁", text: "Доходити до результату й бачити ефект", type: "leader" },
      { emoji: "🛠️", text: "Покращувати процеси, автоматизувати, оптимізувати", type: "engineer" }
    ]
  },
  {
    text: "Який формат роботи тобі ближчий?",
    options: [
      { emoji: "💻", text: "Самостійно, в тиші, з глибоким фокусом", type: "analytic" },
      { emoji: "🎧", text: "З музикою, у вільній атмосфері", type: "creative" },
      { emoji: "🤝", text: "У взаємодії з людьми, обговорюючи ідеї", type: "leader" },
      { emoji: "🧩", text: "З технічними задачами, налаштуванням і схемами", type: "engineer" }
    ]
  },
  {
    text: "Як ти реагуєш на складну проблему?",
    options: [
      { emoji: "🔍", text: "Розкладаю на частини й шукаю закономірності", type: "analytic" },
      { emoji: "💡", text: "Пробую знайти нестандартний, творчий хід", type: "creative" },
      { emoji: "📣", text: "Берусь вести процес і координувати інших", type: "leader" },
      { emoji: "🛠️", text: "Починаю тестувати практичні рішення", type: "engineer" }
    ]
  },
  {
    text: "Що тобі дається найлегше?",
    options: [
      { emoji: "📖", text: "Читати й розуміти складні концепції", type: "analytic" },
      { emoji: "🎇", text: "Генерувати ідеї, бачити образи й сценарії", type: "creative" },
      { emoji: "🧭", text: "Брати відповідальність і задавати напрям", type: "leader" },
      { emoji: "📂", text: "Впорядковувати, структурувати, налаштовувати", type: "engineer" }
    ]
  },
  {
    text: "Який комплімент тобі найближчий?",
    options: [
      { emoji: "🧠", text: "“Ти дуже розумна, з тобою цікаво говорити”", type: "analytic" },
      { emoji: "✨", text: "“Ти така творча й особлива”", type: "creative" },
      { emoji: "🔥", text: "“Ти сильна, з тобою спокійно й надійно”", type: "leader" },
      { emoji: "🔧", text: "“Як добре, що ти є — все працює завдяки тобі”", type: "engineer" }
    ]
  },
  {
    text: "Який стиль мислення тобі ближчий?",
    options: [
      { emoji: "📊", text: "Аналітичний — факти, логіка, структура", type: "analytic" },
      { emoji: "🎭", text: "Образний — асоціації, історії, метафори", type: "creative" },
      { emoji: "🚀", text: "Візійний — бачу цілі, майбутнє, напрям", type: "leader" },
      { emoji: "📐", text: "Системний — бачу механіку та архітектуру", type: "engineer" }
    ]
  },
  {
    text: "Як ти навчаєшся краще?",
    options: [
      { emoji: "📚", text: "Через книги, конспекти, розбір", type: "analytic" },
      { emoji: "🎬", text: "Через приклади, образи, візуал", type: "creative" },
      { emoji: "🎯", text: "Коли розумію, навіщо і куди це веде", type: "leader" },
      { emoji: "🧪", text: "Через практику, тестування, спроби", type: "engineer" }
    ]
  },
  {
    text: "Який результат для тебе найцінніший?",
    options: [
      { emoji: "🧩", text: "Глибоке розуміння й ясність", type: "analytic" },
      { emoji: "🌟", text: "Відчуття натхнення й самовираження", type: "creative" },
      { emoji: "🏆", text: "Досягнута ціль, результат, перемога", type: "leader" },
      { emoji: "🏗️", text: "Створена, працююча система або продукт", type: "engineer" }
    ]
  }
];

// Опис архетипів
const archetypes = {
  analytic: {
    emoji: "📊",
    title: "Ти — Мислитель (аналітичний архетип)",
    desc:
      "Ти бачиш глибше, ніж більшість людей. Твій розум шукає логіку, закономірності та сенси. Ти не задовольняєшся поверхневими відповідями і любиш розбиратися в суті речей.",
    details: [
      "Ти помічаєш деталі, які інші пропускають.",
      "Тобі комфортно там, де є структура, аналітика, складні задачі.",
      "Ти можеш бути сильною в AI, аналітиці даних, дослідженнях, автоматизації.",
      "Твій плюс — глибина мислення. Мінус — іноді можеш “зависати” в аналізі й відкладати дію."
    ]
  },
  creative: {
    emoji: "🎨",
    title: "Ти — Творець (креативний архетип)",
    desc:
      "У тебе образне мислення, сильна інтуїція й природна здатність бачити те, що інші не помічають. Ти мислиш картинками, відчуттями, історіями.",
    details: [
      "Ти легко генеруєш ідеї й бачиш нестандартні рішення.",
      "Тобі близькі дизайн, контент, візуальні проєкти, сторітелінг, AI-креатив.",
      "Ти добре відчуваєш людей, настрій, естетику.",
      "Твій плюс — натхнення. Мінус — іноді важко тримати структуру й доводити до кінця."
    ]
  },
  leader: {
    emoji: "🧭",
    title: "Ти — Лідер (візійний архетип)",
    desc:
      "Ти відчуваєш напрям руху й можеш вести інших. Ти мислиш цілями, впливом і результатами. Для тебе важливо, щоб те, що ти робиш, мало сенс.",
    details: [
      "Ти легко береш відповідальність і приймаєш рішення.",
      "Тобі підходять ролі PM, Product, тимлід, куратор проєктів.",
      "Ти добре бачиш сильні й слабкі сторони людей.",
      "Твій плюс — стратегія й вплив. Мінус — іноді можеш брати на себе забагато."
    ]
  },
  engineer: {
    emoji: "⚙️",
    title: "Ти — Інженер (системний архетип)",
    desc:
      "Ти любиш, коли речі працюють. Ти мислиш системами, процесами, механікою. Ти не просто мрієш — ти будеш налаштовувати, шукати, як зробити ефективніше.",
    details: [
      "Ти відчуваєш себе впевнено поруч з технікою, інструментами, інструкціями.",
      "Тобі підходять напрямки розробки, DevOps, автоматизація, операційний менеджмент.",
      "Ти стабільна опора в командах, де треба “робити, щоб працювало”.",
      "Твій плюс — практичність. Мінус — іноді можеш недооцінювати емоції й “картинку”."
    ]
  }
};

// Стан
let currentIndex = 0;
let scores = {
  analytic: 0,
  creative: 0,
  leader: 0,
  engineer: 0
};

// Елементи DOM
const startScreen = document.getElementById("start-screen");
const questionScreen = document.getElementById("question-screen");
const resultScreen = document.getElementById("result-screen");

const startBtn = document.getElementById("start-btn");
const restartBtn = document.getElementById("restart-btn");

const questionTextEl = document.getElementById("question-text");
const optionsContainer = document.getElementById("options-container");
const stepIndicator = document.getElementById("step-indicator");
const progressBarFill = document.getElementById("progress-bar-fill");

const resultEmojiEl = document.getElementById("result-emoji");
const resultTitleEl = document.getElementById("result-title");
const resultDescEl = document.getElementById("result-desc");
const resultDetailsEl = document.getElementById("result-details");

// Запуск тесту
startBtn.addEventListener("click", () => {
  startScreen.classList.remove("active");
  resultScreen.classList.remove("active");
  questionScreen.classList.add("active");

  currentIndex = 0;
  scores = {
    analytic: 0,
    creative: 0,
    leader: 0,
    engineer: 0
  };

  renderQuestion();
});

// Повторне проходження
restartBtn.addEventListener("click", () => {
  resultScreen.classList.remove("active");
  startScreen.classList.add("active");
});

// Рендер питання
function renderQuestion() {
  const current = questions[currentIndex];
  if (!current) {
    showResult();
    return;
  }

  // Оновлення прогресу
  const total = questions.length;
  const step = currentIndex + 1;
  stepIndicator.textContent = `Питання ${step} з ${total}`;
  const percent = (step / total) * 100;
  progressBarFill.style.width = `${percent}%`;

  // Текст питання
  questionTextEl.textContent = current.text;

  // Варіанти
  optionsContainer.innerHTML = "";
  current.options.forEach((opt) => {
    const btn = document.createElement("button");
    btn.className = "option-btn";

    const emojiSpan = document.createElement("span");
    emojiSpan.className = "option-emoji";
    emojiSpan.textContent = opt.emoji;

    const textSpan = document.createElement("span");
    textSpan.className = "option-text";
    textSpan.textContent = opt.text;

    btn.appendChild(emojiSpan);
    btn.appendChild(textSpan);

    btn.addEventListener("click", () => handleAnswer(opt.type));

    optionsContainer.appendChild(btn);
  });
}

// Обробка відповіді
function handleAnswer(type) {
  // Додаємо бал
  scores[type]++;

  // Переходимо до наступного питання
  currentIndex++;

  if (currentIndex >= questions.length) {
    showResult();
  } else {
    renderQuestion();
  }
}

// Показ результату
function showResult() {
  questionScreen.classList.remove("active");
  resultScreen.classList.add("active");

  // Визначаємо архетип з найбільшим значенням
  const finalType = Object.keys(scores).reduce((a, b) =>
    scores[a] > scores[b] ? a : b
  );

  const data = archetypes[finalType];

  resultEmojiEl.textContent = data.emoji;
  resultTitleEl.textContent = data.title;
  resultDescEl.textContent = data.desc;

  resultDetailsEl.innerHTML = "";
  data.details.forEach((item) => {
    const li = document.createElement("li");
    li.textContent = item;
    resultDetailsEl.appendChild(li);
  });
}

// Якщо дуже хочеш, можемо показувати консольні логи для дебагу
console.log("Mind Archetype Test loaded");
