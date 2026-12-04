const $ = s => document.querySelector(s);
const $$ = s => [...document.querySelectorAll(s)];

const IS_LOCAL_HOST = ["localhost", "127.0.0.1", ""].includes(location.hostname) || location.protocol === "file:";
const API_BASE = (location.protocol === "http:" || location.protocol === "https:") && location.port === "3001"
  ? ""
  : (IS_LOCAL_HOST ? "http://localhost:3001" : null);

const ISSUE_CATEGORIES = new Set([
  "Мәселе", "Жол", "Тазалық", "Қоғамдық көлік", "Жарықтандыру", "Көгалдандыру", "Басқа"
]);

const AUDIENCE_KEYWORDS = {
  "Аналар үшін": ["саябақ", "аула", "жаяу", "қауіпсіз"],
  "Ерекше қажеттіліктері бар тұрғындар үшін": ["жаяу", "автобус", "көлік", "жол"],
  "Қала тұрғындары үшін": ["жол", "жарық", "көлік", "қала"],
  "Ауылдық тұрғындар үшін": ["жол", "шам", "автобус"],
  "Туристер үшін": ["субұрқақ", "саябақ", "орталық", "қала"]
};

const SECTION_DASHBOARDS = {
  "home": {
    kicker: "БАСТЫ БӨЛІМ · ДАШБОРД",
    title: "Басты бет дашборды",
    subtitle: "Қала бойынша жалпы шолу және тұрғындар пікірлері",
    targetView: "home",
    comments: [
      { id: 1, author: "Аружан", date: "Бүгін, 11:20", text: "Басты беттегі карта мен бөлімдер өте ыңғайлы орналасқан." },
      { id: 2, author: "Нұрдәулет", date: "Бүгін, 12:05", text: "Қаладағы барлық өзекті мәселелерді бір жерден көруге болады." }
    ]
  },
  "Аналар үшін": {
    kicker: "АУДИТОРИЯ · ДАШБОРД",
    title: "Аналар үшін дашборды",
    subtitle: "Ойын алаңдары, саябақтар және жаяу жүргінші қауіпсіздігі",
    targetView: "feed",
    audience: "Аналар үшін",
    comments: [
      { id: 1, author: "Айгүл", date: "Бүгін, 10:15", text: "Орталық саябақта балалар арбасына арналған пандустарды көбейту керек." },
      { id: 2, author: "Мадина", date: "Кеше, 18:40", text: "Аула ішіндегі ойын алаңдарына жарық қосылса екен." }
    ]
  },
  "Ерекше қажеттіліктері бар тұрғындар үшін": {
    kicker: "АУДИТОРИЯ · ДАШБОРД",
    title: "Ерекше қажеттіліктер дашборды",
    subtitle: "Қолжетімді орта, пандустар және қоғамдық көлік жағдайы",
    targetView: "feed",
    audience: "Ерекше қажеттіліктері бар тұрғындар үшін",
    comments: [
      { id: 1, author: "Серік", date: "Бүгін, 09:50", text: "Кейбір аялдамаларда төмен еденді автобустар жиі жүрсе жақсы болар еді." },
      { id: 2, author: "Дана", date: "Кеше, 16:10", text: "Байқоңыр даңғылындағы жаяу өткелге дыбыстық бағдаршам қажет." }
    ]
  },
  "Қала тұрғындары үшін": {
    kicker: "АУДИТОРИЯ · ДАШБОРД",
    title: "Қала тұрғындары дашборды",
    subtitle: "Жол сапасы, көше жарығы және коммуналдық қызметтер",
    targetView: "feed",
    audience: "Қала тұрғындары үшін",
    comments: [
      { id: 1, author: "Ержан", date: "Бүгін, 13:00", text: "Кешкі уақытта шеткі көшелерді жарықтандыру бірінші кезекте тұр." },
      { id: 2, author: "Айгерім", date: "Кеше, 20:15", text: "Қоғамдық көлік кестесін кешкі 21:00-ден кейін де ұзартуды ұсынамын." }
    ]
  },
  "Ауылдық тұрғындар үшін": {
    kicker: "АУДИТОРИЯ · ДАШБОРД",
    title: "Ауылдық тұрғындар дашборды",
    subtitle: "Кірме жолдар, ауыларалық автобустар және инфрақұрылым",
    targetView: "feed",
    audience: "Ауылдық тұрғындар үшін",
    comments: [
      { id: 1, author: "Бауыржан", date: "Бүгін, 08:30", text: "Тасбөгет бағытындағы таңғы автобустар санын арттыру қажет." },
      { id: 2, author: "Гүлнәр", date: "Кеше, 15:25", text: "Ауыл көшелеріне қосымша түнгі шамдар орнатылса дейміз." }
    ]
  },
  "Туристер үшін": {
    kicker: "АУДИТОРИЯ · ДАШБОРД",
    title: "Туристер үшін дашборды",
    subtitle: "Көрнекі орындар, бағыттағыштар және қалалық демалыс аймақтары",
    targetView: "feed",
    audience: "Туристер үшін",
    comments: [
      { id: 1, author: "Әсел", date: "Бүгін, 14:10", text: "Орталық алаң мен субұрқақ маңында үш тілдегі туристік карталар орнатылса тамаша болар еді." },
      { id: 2, author: "Тимур", date: "Кеше, 19:05", text: "Қорқыт ата мемориалы бағытына арналған туристік анықтамалық өте пайдалы." }
    ]
  },
  "feed": {
    kicker: "ҚОҒАМДАСТЫҚ · ДАШБОРД",
    title: "«Жүрек» таспасы дашборды",
    subtitle: "Барлық жарияланымдар, лайктар және тұрғындар белсенділігі",
    targetView: "feed",
    comments: [
      { id: 1, author: "Мадина", date: "Бүгін, 11:45", text: "Танымал пікірлерді сүзгі арқылы оңай табуға болады екен." },
      { id: 2, author: "Нұрдәулет", date: "Кеше, 17:30", text: "Фотосы бар өтініштер назарды тезірек аударады." }
    ]
  },
  "create": {
    kicker: "ӨТІНІШ БЕРУ · ДАШБОРД",
    title: "Пікір қалдыру дашборды",
    subtitle: "Жаңа өтініштер ағыны және санаттар бойынша белсенділік",
    targetView: "create",
    comments: [
      { id: 1, author: "Аружан", date: "Бүгін, 10:05", text: "Мекенжайды нақты жазғанда әкімші тексеруі жылдамырақ өтеді." }
    ]
  },
  "map": {
    kicker: "МОНИТОРИНГ · ДАШБОРД",
    title: "Қала картасы дашборды",
    subtitle: "Картадағы белсенді нүктелер мен аудандар талдауы",
    targetView: "map",
    comments: [
      { id: 1, author: "Ержан", date: "Бүгін, 12:40", text: "Байқоңыр даңғылындағы қызыл маркерді тезірек жөндеу тізіміне қосса екен." },
      { id: 2, author: "Әсел", date: "Кеше, 21:00", text: "Жасыл маркерлер саны көбейгені қуантады." }
    ]
  },
  "messages": {
    kicker: "ЧАТ · ДАШБОРД",
    title: "Хабарламалар дашборды",
    subtitle: "Аудан тұрғындары мен бастамашыл топтардың талқылаулары",
    targetView: "messages",
    comments: [
      { id: 1, author: "Аула бастамасы", date: "Бүгін, 14:25", text: "Сенбі күні ауланы көгалдандыру бойынша жиналыс өткіземіз." }
    ]
  },
  "profile": {
    kicker: "ЖЕКЕ КАБИНЕТ · ДАШБОРД",
    title: "Менің аккаунтым дашборды",
    subtitle: "Жеке жарияланымдар, лайктар және репост статистикасы",
    targetView: "profile",
    comments: [
      { id: 1, author: "Ақнұр", date: "Бүгін, 09:15", text: "Өз пікірлерімнің мәртебесін осы дашбордтан бақылап отырамын." }
    ]
  },
  "admin": {
    kicker: "МОДЕРАЦИЯ · ДАШБОРД",
    title: "Әкімші панелі дашборды",
    subtitle: "ЖИ сұрыптауы, басымдық деңгейлері және бекіту кезегі",
    targetView: "admin",
    comments: [
      { id: 1, author: "Модератор", date: "Бүгін, 13:15", text: "Жоғары басымдықтағы өтініштер алдымен тексеріліп, расталады." },
      { id: 2, author: "Админ", date: "Кеше, 18:00", text: "Қайталанатын шағымдарды біріктіріп тексеру ұсынылады." }
    ]
  }
};

const HOME_DASHBOARD_KEYS = [
  "Аналар үшін",
  "Ерекше қажеттіліктері бар тұрғындар үшін",
  "Қала тұрғындары үшін",
  "Ауылдық тұрғындар үшін",
  "Туристер үшін",
  "feed",
  "create",
  "map",
  "messages",
  "admin"
];

const I18N = {
  "Қазақ": {
    searchPlaceholder: "Іздеу...",
    accountBtn: "♙ Менің аккаунтым",
    heroEyebrow: "SMART CITY · ҚЫЗЫЛОРДА",
    heroTitle: "Қызылорда өңірінің<br>дамуына өз үлесіңізді<br>қосыңыз!",
    heroDesc: "Ordadev — Қызылорда тұрғындарының пікірін тыңдайтын, қаламызды бірге жақсартатын заманауи платформа.",
    heroBtn: "Жалғастыру <span>→</span>",
    sectionTitle: "Қаламыздағы өзекті мәселелер",
    viewMap: "Картадан көру →",
    feedTitle: "Жүрек",
    feedSubtitle: "Ең танымал пікірлер мен қалалық жаңалықтар",
    addPostBtn: "＋ Пікір қосу",
    createTitle: "＋ Пікір қалдыру",
    mapTitle: "📍 Қала картасы",
    messagesTitle: "Хабарламалар",
    adminTitle: "Әкімші панелі",
    adminBtn: "Әкімшіге кіру"
  },
  "Русский": {
    searchPlaceholder: "Поиск...",
    accountBtn: "♙ Мой аккаунт",
    heroEyebrow: "SMART CITY · КЫЗЫЛОРДА",
    heroTitle: "Внесите свой вклад<br>в развитие региона<br>Кызылорда!",
    heroDesc: "Ordadev — современная платформа, которая слышит жителей Кызылорды и помогает вместе улучшать город.",
    heroBtn: "Продолжить <span>→</span>",
    sectionTitle: "Актуальные вопросы города",
    viewMap: "Смотреть на карте →",
    feedTitle: "Лента",
    feedSubtitle: "Популярные отзывы и городские новости",
    addPostBtn: "＋ Добавить отзыв",
    createTitle: "＋ Оставить отзыв",
    mapTitle: "📍 Карта города",
    messagesTitle: "Сообщения",
    adminTitle: "Панель администратора",
    adminBtn: "Вход для админа"
  },
  "English": {
    searchPlaceholder: "Search...",
    accountBtn: "♙ My Account",
    heroEyebrow: "SMART CITY · QYZYLORDA",
    heroTitle: "Contribute to the<br>development of<br>Qyzylorda region!",
    heroDesc: "Ordadev is a modern civic platform that listens to Qyzylorda residents and helps improve the city together.",
    heroBtn: "Continue <span>→</span>",
    sectionTitle: "Current City Issues",
    viewMap: "View on map →",
    feedTitle: "Pulse",
    feedSubtitle: "Top community posts and city updates",
    addPostBtn: "＋ Add Post",
    createTitle: "＋ Submit Feedback",
    mapTitle: "📍 City Map",
    messagesTitle: "Messages",
    adminTitle: "Admin Panel",
    adminBtn: "Admin Access"
  }
};

let currentView = "home";
let currentFilter = "Барлығы";
let currentSearch = "";
let currentAudience = "";
let currentUser = false;
let likedCount = 0;
let repostCount = 0;
let approvedCount = 0;
let uploadedImage = "";
let zoom = 1;
let activeHomeDashboard = null;
const openSectionDashboards = {};

let posts = [
  {id:1,title:"Жолымызды жөндеңдер!",text:"Байқоңыр даңғылы бойындағы жол жабынын жөндеу қажет. Жүргізушілерге де, жаяу жүргіншілерге де қолайсыз.",category:"Мәселе",place:"Байқоңыр даңғылы",author:"Аружан",date:"2 желтоқсан",likes:132,comments:24,reposts:18,image:"https://images.unsplash.com/photo-1519608487953-e999c86e7455?auto=format&fit=crop&w=800&q=80",commentList:[{author:"Ержан",date:"2 желтоқсан",text:"Бұл жерде таңертең кептеліс көп болады, тезірек жөнделсе екен."}]},
  {id:2,title:"Қаладағы саябақтар әдемі екен!",text:"Саябақтарда демалуға жақсы жағдай жасалған. Осындай жасыл аймақтар көбейе берсін!",category:"Қала өмірі",place:"Орталық саябақ",author:"Нұрдәулет",date:"1 желтоқсан",likes:856,comments:97,reposts:74,image:"https://images.unsplash.com/photo-1519331379826-f10be5486c6f?auto=format&fit=crop&w=800&q=80",commentList:[{author:"Айгүл",date:"1 желтоқсан",text:"Балалармен серуендеуге өте жайлы орын!"}]},
  {id:3,title:"Қоғамдық көлік мәселесі бар...",text:"Кейбір бағыттарда автобустар сирек жүреді. Кестені реттеу ұсынылады.",category:"Мәселе",place:"Қала орталығы",author:"Айгерім",date:"1 желтоқсан",likes:723,comments:120,reposts:52,image:"https://images.unsplash.com/photo-1570125909232-eb263c188f7e?auto=format&fit=crop&w=800&q=80",commentList:[{author:"Серік",date:"1 желтоқсан",text:"№18 бағыттағы автобусты көбейту керек."}]},
  {id:4,title:"Қаламыз көркейе берсін!",text:"Қаланың жаңа келбеті қуантады. Тұрғындар да ортақ кеңістікті таза ұстайық.",category:"Қоғам",place:"Қызылорда",author:"Мадина",date:"30 қараша",likes:245,comments:31,reposts:22,image:"https://images.unsplash.com/photo-1519501025264-65ba15a82390?auto=format&fit=crop&w=800&q=80",commentList:[]},
  {id:5,title:"Көшеге жарық орнату қажет",text:"Кешкі уақытта осы көшеде жарық жеткіліксіз. Қосымша шам орнатуды ұсынамын.",category:"Мәселе",place:"Тұрғын аудан",author:"Ержан",date:"29 қараша",likes:186,comments:19,reposts:13,image:"https://images.unsplash.com/photo-1519608487953-e999c86e7455?auto=format&fit=crop&w=800&q=80",commentList:[]},
  {id:6,title:"Қалалық субұрқақ",text:"Кешкі уақытта субұрқақ маңы тұрғындар үшін тамаша демалыс орны.",category:"Іс-шара",place:"Орталық алаң",author:"Әсел",date:"28 қараша",likes:412,comments:44,reposts:35,image:"https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=800&q=80",commentList:[]}
];

let queue = [
  {id:1,title:"Байқоңыр даңғылындағы жол сапасы",text:"Байқоңыр даңғылындағы жол жабынын жөндеу қажет",category:"Жол",priority:"Орташа",score:79,engagement:156,status:"Тексеруді күтуде"},
  {id:2,title:"Көшені жарықтандыру",text:"Көшеде жарық жеткіліксіз",category:"Жарықтандыру",priority:"Төмен",score:53,engagement:51,status:"Тексеруді күтуде"},
  {id:3,title:"Қоғамдық көлік кестесі",text:"Автобус күту уақыты ұзақ",category:"Қоғамдық көлік",priority:"Орташа",score:74,engagement:137,status:"Тексеруді күтуде"}
];

function escapeHTML(s) {
  return String(s).replace(/[&<>"']/g, c => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
  }[c]));
}

function toast(msg) {
  const el = $("#toast");
  el.textContent = msg;
  el.classList.add("show");
  clearTimeout(toast._timer);
  toast._timer = setTimeout(() => el.classList.remove("show"), 2600);
}

async function apiRequest(path, options = {}) {
  if (API_BASE === null) throw new Error("Static demo mode");
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 1500);
  try {
    const res = await fetch(`${API_BASE}${path}`, {
      ...options,
      signal: controller.signal,
      headers: {
        "Content-Type": "application/json",
        ...(options.headers || {})
      }
    });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    return await res.json();
  } finally {
    clearTimeout(timer);
  }
}

function analyzeReport(report) {
  const text = `${report.title || ""} ${report.text || ""}`.toLowerCase();
  let category = report.category || "Басқа";
  if (/жол|шұңқыр|асфальт/.test(text)) category = "Жол";
  else if (/жарық|шам|қараңғы/.test(text)) category = "Жарықтандыру";
  else if (/автобус|көлік|маршрут/.test(text)) category = "Қоғамдық көлік";
  else if (/қоқыс|тазалық/.test(text)) category = "Тазалық";

  const engagement = report.engagement ?? ((report.likes || 0) + (report.comments || 0));
  const severity = /қауіпті|апат|шұғыл|құлаған/.test(text) ? 30 : 0;
  const score = Math.min(99, 40 + Math.round(engagement * 0.25) + severity);
  const priority = score >= 85 ? "Жоғары" : score >= 65 ? "Орташа" : "Төмен";
  return { category, score, priority, engagement };
}

function mapBackendReport(r) {
  const ai = r.ai || analyzeReport(r);
  const text = r.text || "";
  return {
    id: r.id,
    title: text.length > 65 ? `${text.slice(0, 65)}…` : text,
    text,
    category: ai.category || r.category || "Басқа",
    priority: ai.priority || "Төмен",
    score: ai.score ?? 50,
    engagement: ai.engagement ?? ((r.likes || 0) + (r.comments || 0)),
    status: r.status === "approved_by_admin" ? "Әкімші тексерді" : "Тексеруді күтуде"
  };
}

async function syncQueueFromBackend() {
  try {
    const data = await apiRequest("/api/reports");
    if (Array.isArray(data) && data.length) {
      queue = data.map(mapBackendReport);
      approvedCount = queue.filter(q => q.status === "Әкімші тексерді").length;
      if (currentView === "admin") renderQueue();
      renderAllDashboards();
    }
  } catch {
    // Serverless demo fallback: keep local queue.
  }
}

function getAudiencePosts(audience) {
  const kws = AUDIENCE_KEYWORDS[audience] || [];
  return posts.filter(p => {
    const hay = `${p.title} ${p.text} ${p.place} ${p.category}`.toLowerCase();
    return kws.some(kw => hay.includes(kw));
  });
}

function getDashboardMetrics(key) {
  const dash = SECTION_DASHBOARDS[key];
  const commentCount = dash.comments.length;

  if (AUDIENCE_KEYWORDS[key]) {
    const list = getAudiencePosts(key);
    const totalLikes = list.reduce((s, p) => s + p.likes, 0);
    return [
      { label: "Жазба", value: list.length },
      { label: "Лайк", value: totalLikes },
      { label: "Дашборд пікірі", value: commentCount }
    ];
  }

  switch (key) {
    case "home":
      return [
        { label: "Бөлім дашборды", value: HOME_DASHBOARD_KEYS.length },
        { label: "Жалпы пікір", value: posts.length },
        { label: "Дашборд пікірі", value: commentCount }
      ];
    case "feed":
      return [
        { label: "Жарияланым", value: posts.length },
        { label: "Лайк", value: posts.reduce((s, p) => s + p.likes, 0) },
        { label: "Дашборд пікірі", value: commentCount }
      ];
    case "create":
      return [
        { label: "Барлық өтініш", value: queue.length },
        { label: "Кезекте", value: queue.filter(q => q.status === "Тексеруді күтуде").length },
        { label: "Дашборд пікірі", value: commentCount }
      ];
    case "map":
      return [
        { label: "Карта нүктесі", value: $$("#mapCanvas .map-pin").length },
        { label: "Мәселелі", value: $$("#mapCanvas .pin-red").length },
        { label: "Дашборд пікірі", value: commentCount }
      ];
    case "messages":
      return [
        { label: "Белсенді чат", value: $$(".chat-contact").length },
        { label: "Хабарлама", value: $$("#chatMessages .message").length },
        { label: "Дашборд пікірі", value: commentCount }
      ];
    case "profile":
      return [
        { label: "Менің пікірім", value: posts.filter(p => p.author === "Ақнұр").length },
        { label: "Менің лайкым", value: likedCount },
        { label: "Дашборд пікірі", value: commentCount }
      ];
    case "admin":
      return [
        { label: "Кезекте", value: queue.filter(q => q.status === "Тексеруді күтуде").length },
        { label: "Тексерілді", value: approvedCount },
        { label: "Дашборд пікірі", value: commentCount }
      ];
    default:
      return [
        { label: "Элемент", value: 0 },
        { label: "Белсенділік", value: 0 },
        { label: "Дашборд пікірі", value: commentCount }
      ];
  }
}

function buildDashboardCardHTML(key, isOpen) {
  const dash = SECTION_DASHBOARDS[key];
  const metrics = getDashboardMetrics(key);
  return `
    <button type="button" class="dashboard-card ${isOpen ? "active" : ""}" data-dashboard-key="${escapeHTML(key)}">
      <div class="dashboard-top">
        <div>
          <span class="dashboard-kicker">${escapeHTML(dash.kicker)}</span>
          <h3 class="dashboard-title">${escapeHTML(dash.title)}</h3>
          <p class="dashboard-subtitle">${escapeHTML(dash.subtitle)}</p>
        </div>
        <span class="dashboard-pill">▢ Пікірлер (${dash.comments.length})</span>
      </div>
      <div class="dashboard-metrics">
        ${metrics.map(m => `<div class="dashboard-metric"><small>${escapeHTML(m.label)}</small><b>${m.value}</b></div>`).join("")}
      </div>
    </button>
  `;
}

function buildCommentsPanelHTML(key, { showNavigateBtn = false } = {}) {
  const dash = SECTION_DASHBOARDS[key];
  const items = dash.comments.map(c => `
    <div class="dashboard-comment-item">
      <div class="dashboard-comment-meta"><b>${escapeHTML(c.author)}</b><span>${escapeHTML(c.date)}</span></div>
      <p>${escapeHTML(c.text)}</p>
    </div>
  `).join("") || `<p class="dashboard-subtitle">Бұл дашбордта әзірге пікір жоқ. Алғашқы пікірді жазыңыз!</p>`;

  return `
    <div class="dashboard-comments-panel" data-panel-for="${escapeHTML(key)}">
      <div class="dashboard-comments-head">
        <h3>${escapeHTML(dash.title)} — пікірлер (${dash.comments.length})</h3>
        <div class="dashboard-comments-actions">
          ${showNavigateBtn && dash.targetView !== "home"
            ? `<button type="button" class="btn btn-outline" data-jump-dashboard="${escapeHTML(key)}">Бөлімге өту →</button>`
            : ""}
          <button type="button" class="btn btn-outline" data-close-dashboard="${escapeHTML(key)}">Жабу ×</button>
        </div>
      </div>
      <div class="dashboard-comments-list">${items}</div>
      <form class="dashboard-comment-form" data-comment-form="${escapeHTML(key)}">
        <input type="text" placeholder="Осы дашбордқа пікір жазыңыз..." maxlength="300" required>
        <button class="btn btn-primary" type="submit">Жіберу</button>
      </form>
    </div>
  `;
}

function bindDashboardCommentHandlers(container, onUpdate) {
  container.querySelectorAll("[data-close-dashboard]").forEach(btn => {
    btn.onclick = () => {
      const key = btn.dataset.closeDashboard;
      if (container.id === "homeDashboardComments") {
        activeHomeDashboard = null;
      } else {
        openSectionDashboards[currentView] = false;
      }
      onUpdate(key);
    };
  });

  container.querySelectorAll("[data-jump-dashboard]").forEach(btn => {
    btn.onclick = () => {
      const key = btn.dataset.jumpDashboard;
      const dash = SECTION_DASHBOARDS[key];
      if (!dash) return;
      if (dash.audience) {
        currentAudience = dash.audience;
        currentFilter = "Барлығы";
        $$("[data-filter]").forEach(x => x.classList.toggle("active", x.dataset.filter === "Барлығы"));
        $$(".audience-nav button").forEach(b => b.classList.toggle("active", b.dataset.category === dash.audience));
      }
      openSectionDashboards[dash.targetView] = true;
      showView(dash.targetView);
    };
  });

  container.querySelectorAll("[data-comment-form]").forEach(form => {
    form.onsubmit = e => {
      e.preventDefault();
      const key = form.dataset.commentForm;
      const input = form.querySelector("input");
      const text = input.value.trim();
      if (!text) return;
      SECTION_DASHBOARDS[key].comments.unshift({
        id: Date.now(),
        author: currentUser ? "Ақнұр" : "Қонақ",
        date: "Қазір",
        text
      });
      input.value = "";
      toast("Дашбордқа пікір қосылды");
      renderAllDashboards();
    };
  });
}

function renderSectionDashboard(hostId, sectionKey, viewKey) {
  const host = $(`#${hostId}`);
  if (!host) return;
  const isOpen = !!openSectionDashboards[viewKey];
  host.innerHTML = buildDashboardCardHTML(sectionKey, isOpen) + (isOpen ? buildCommentsPanelHTML(sectionKey) : "");

  const cardBtn = host.querySelector("[data-dashboard-key]");
  if (cardBtn) {
    cardBtn.onclick = () => {
      openSectionDashboards[viewKey] = !openSectionDashboards[viewKey];
      renderSectionDashboard(hostId, sectionKey, viewKey);
    };
  }

  if (isOpen) {
    bindDashboardCommentHandlers(host, () => renderSectionDashboard(hostId, sectionKey, viewKey));
  }
}

function renderHomeDashboards() {
  const homeHost = $("#homeDashboard");
  const gridHost = $("#allSectionDashboards");
  const commentsHost = $("#homeDashboardComments");
  if (!homeHost || !gridHost || !commentsHost) return;

  homeHost.innerHTML = buildDashboardCardHTML("home", activeHomeDashboard === "home");
  gridHost.innerHTML = HOME_DASHBOARD_KEYS.map(key => buildDashboardCardHTML(key, activeHomeDashboard === key)).join("");

  [homeHost, gridHost].forEach(el => {
    el.querySelectorAll("[data-dashboard-key]").forEach(btn => {
      btn.onclick = () => {
        const key = btn.dataset.dashboardKey;
        activeHomeDashboard = activeHomeDashboard === key ? null : key;
        renderHomeDashboards();
        if (activeHomeDashboard) {
          commentsHost.scrollIntoView({ behavior: "smooth", block: "nearest" });
        }
      };
    });
  });

  if (activeHomeDashboard && SECTION_DASHBOARDS[activeHomeDashboard]) {
    commentsHost.innerHTML = buildCommentsPanelHTML(activeHomeDashboard, { showNavigateBtn: true });
    bindDashboardCommentHandlers(commentsHost, () => renderHomeDashboards());
  } else {
    commentsHost.innerHTML = "";
  }
}

function renderAllDashboards() {
  renderHomeDashboards();
  const feedKey = currentAudience && SECTION_DASHBOARDS[currentAudience] ? currentAudience : "feed";
  renderSectionDashboard("feedDashboard", feedKey, "feed");
  renderSectionDashboard("createDashboard", "create", "create");
  renderSectionDashboard("mapDashboard", "map", "map");
  renderSectionDashboard("messagesDashboard", "messages", "messages");
  renderSectionDashboard("profileDashboard", "profile", "profile");
  renderSectionDashboard("adminDashboard", "admin", "admin");
}

function showView(name) {
  if (name === "profile" && !currentUser) {
    $("#loginModal").hidden = false;
    return;
  }
  currentView = name;
  $$(".view").forEach(v => v.classList.remove("active"));
  const target = $(`#${name}View`);
  if (target) target.classList.add("active");
  window.scrollTo({ top: 0, behavior: "smooth" });
  renderAllDashboards();
  if (name === "feed") renderPosts();
  if (name === "profile") renderProfile();
  if (name === "admin") {
    renderQueue();
    syncQueueFromBackend();
  }
}

function matchesFilter(post) {
  if (currentFilter === "Мәселе") {
    if (!ISSUE_CATEGORIES.has(post.category)) return false;
  } else if (currentFilter !== "Барлығы" && post.category !== currentFilter) {
    return false;
  }

  if (currentAudience && AUDIENCE_KEYWORDS[currentAudience]) {
    const hay = `${post.title} ${post.text} ${post.place} ${post.category}`.toLowerCase();
    const matched = AUDIENCE_KEYWORDS[currentAudience].some(kw => hay.includes(kw));
    if (!matched) return false;
  }

  if (currentSearch) {
    const hay = `${post.title} ${post.text} ${post.place} ${post.category}`.toLowerCase();
    if (!hay.includes(currentSearch)) return false;
  }

  return true;
}

function openPostCommentsModal(post) {
  const body = $("#postCommentsModalBody");
  if (!post.commentList) post.commentList = [];
  const listHTML = post.commentList.map(c => `
    <div class="dashboard-comment-item">
      <div class="dashboard-comment-meta"><b>${escapeHTML(c.author)}</b><span>${escapeHTML(c.date)}</span></div>
      <p>${escapeHTML(c.text)}</p>
    </div>
  `).join("") || `<p class="dashboard-subtitle">Әзірге жаңа пікір жоқ (жалпы саны: ${post.comments}).</p>`;

  body.innerHTML = `
    <h2>${escapeHTML(post.title)}</h2>
    <p class="modal-sub">${escapeHTML(post.author)} · ${escapeHTML(post.place || "Қызылорда")} · Пікірлер: ${post.comments}</p>
    <div class="dashboard-comments-list">${listHTML}</div>
    <form class="dashboard-comment-form" id="modalPostCommentForm">
      <input type="text" placeholder="Пікіріңізді жазыңыз..." maxlength="300" required>
      <button class="btn btn-primary" type="submit">Жіберу</button>
    </form>
  `;
  $("#commentsModal").hidden = false;

  $("#modalPostCommentForm").onsubmit = e => {
    e.preventDefault();
    const input = e.target.querySelector("input");
    const text = input.value.trim();
    if (!text) return;
    post.comments++;
    post.commentList.unshift({
      author: currentUser ? "Ақнұр" : "Қонақ",
      date: "Қазір",
      text
    });
    renderPosts();
    renderAllDashboards();
    openPostCommentsModal(post);
    toast("Пікіріңіз қосылды");
  };
}

function renderPosts() {
  const grid = $("#postsGrid");
  const filtered = posts.filter(matchesFilter);
  const emptyMsg = currentSearch
    ? "Іздеу бойынша нәтиже табылмады."
    : "Бұл санатта әзірге пікір жоқ.";

  grid.innerHTML = filtered.map(p => `
    <article class="post-card">
      <div class="post-image">
        ${p.image ? `<img src="${escapeHTML(p.image)}" alt="">` : ""}
        <span class="post-category">${escapeHTML(p.category)}</span>
      </div>
      <div class="post-body">
        <h3>${escapeHTML(p.title)}</h3>
        <p>${escapeHTML(p.text)}</p>
        <div class="post-meta">${escapeHTML(p.author)} · ${escapeHTML(p.date)} · ${escapeHTML(p.place || "Қызылорда")}</div>
        <div class="post-actions">
          <button class="${p.liked ? "liked" : ""}" data-like="${p.id}">♥ ${p.likes}</button>
          <button data-comment="${p.id}">▢ ${p.comments}</button>
          <button data-repost="${p.id}">➦ ${p.reposts} Репост</button>
        </div>
      </div>
    </article>
  `).join("") || `<p>${emptyMsg}</p>`;

  $$("[data-like]").forEach(b => {
    b.onclick = () => {
      if (!currentUser) {
        $("#loginModal").hidden = false;
        return;
      }
      const p = posts.find(x => String(x.id) === b.dataset.like);
      if (!p) return;
      p.liked = !p.liked;
      p.likes += p.liked ? 1 : -1;
      likedCount += p.liked ? 1 : -1;
      renderPosts();
      renderAllDashboards();
    };
  });

  $$("[data-comment]").forEach(b => {
    b.onclick = () => {
      const p = posts.find(x => String(x.id) === b.dataset.comment);
      if (p) openPostCommentsModal(p);
    };
  });

  $$("[data-repost]").forEach(b => {
    b.onclick = () => {
      if (!currentUser) {
        $("#loginModal").hidden = false;
        return;
      }
      const p = posts.find(x => String(x.id) === b.dataset.repost);
      if (!p) return;
      p.reposts++;
      repostCount++;
      renderPosts();
      renderAllDashboards();
      toast("Жазба профиліңізге репост жасалды");
    };
  });
}

function renderProfile() {
  const userPosts = posts.filter(p => p.author === "Ақнұр");
  $("#myPosts").textContent = userPosts.length;
  $("#myLikes").textContent = likedCount;
  $("#myReposts").textContent = repostCount;
  $("#activityPosts").textContent = userPosts.length;
  $("#activityLikes").textContent = likedCount;
  $("#activityReposts").textContent = repostCount;
  $("#myActivity").innerHTML = userPosts.map(p =>
    `<p><b>${escapeHTML(p.title)}</b><br><small>${escapeHTML(p.date)} · ${escapeHTML(p.category)}</small></p>`
  ).join("") || "<p>Әзірге жарияланған пікір жоқ.</p>";
}

function renderQueue() {
  const sorted = [...queue].sort((a, b) => b.score - a.score || b.engagement - a.engagement);
  $("#queueCount").textContent = queue.filter(x => x.status === "Тексеруді күтуде").length;
  $("#highPriorityCount").textContent = queue.filter(x => x.priority === "Жоғары").length;
  $("#approvedCount").textContent = approvedCount;

  $("#adminQueue").innerHTML = sorted.map(q => `
    <div class="queue-item">
      <div>
        <h3>${escapeHTML(q.title)}</h3>
        <p>${escapeHTML(q.text)}</p>
        <div class="queue-meta">
          <span class="priority ${q.priority === "Орташа" ? "medium" : q.priority === "Төмен" ? "low" : ""}">${escapeHTML(q.priority)} басымдық</span>
          ${escapeHTML(q.category)} · Белсенділік: ${q.engagement} · AI сенімділік: ${q.score}% · ${escapeHTML(q.status)}
        </div>
      </div>
      <div class="queue-actions">
        <button data-detail="${q.id}">Талдау</button>
        ${q.status === "Тексеруді күтуде"
          ? `<button class="approve" data-approve="${q.id}">✓ Тексерілді</button>`
          : "<button disabled>✓ Белгіленді</button>"}
      </div>
    </div>
  `).join("") || "<p>Кезекте өтініш жоқ.</p>";

  $$("[data-detail]").forEach(b => {
    b.onclick = () => {
      const q = queue.find(x => String(x.id) === b.dataset.detail);
      if (!q) return;
      alert(`AI алдын ала талдауы\nСанат: ${q.category}\nБасымдық: ${q.priority}\nСенімділік: ${q.score}%\nБелсенділік: ${q.engagement}\n\nБұл шешім емес. Әкімші мазмұнды тексеруі керек.`);
    };
  });

  $$("[data-approve]").forEach(b => {
    b.onclick = async () => {
      const q = queue.find(x => String(x.id) === b.dataset.approve);
      if (!q) return;
      q.status = "Әкімші тексерді";
      approvedCount++;
      renderQueue();
      renderAllDashboards();

      try {
        const res = await apiRequest(`/api/reports/${q.id}/approve`, { method: "POST" });
        toast(res.notice || "Өтініш тексерілді.");
      } catch {
        toast("Өтініш тексерілді. Нақты жіберу интеграциясы қосылмаған.");
      }
    };
  });
}

function applyLanguage(lang) {
  const dict = I18N[lang] || I18N["Қазақ"];
  $("#globalSearch").placeholder = dict.searchPlaceholder;
  if (!currentUser) $("#accountBtn").textContent = dict.accountBtn;
  $(".hero-copy .eyebrow").innerHTML = `<i></i> ${dict.heroEyebrow}`;
  $(".hero-copy h1").innerHTML = dict.heroTitle;
  $(".hero-copy p").textContent = dict.heroDesc;
  $(".hero-copy .btn-large").innerHTML = dict.heroBtn;
  const issueHead = $$("#homeView .section-head h2")[1];
  if (issueHead) issueHead.textContent = dict.sectionTitle;
  const viewMapBtn = $("#homeView .section-head .text-link");
  if (viewMapBtn) viewMapBtn.textContent = dict.viewMap;
  $("#feedView .page-heading h1").textContent = dict.feedTitle;
  $("#feedView .page-heading p").textContent = dict.feedSubtitle;
  $("#feedView .page-heading .btn").textContent = dict.addPostBtn;
  $("#createView .page-heading h1").textContent = dict.createTitle;
  $("#mapView .page-heading h1").textContent = dict.mapTitle;
  $("#messagesView .page-heading h1").textContent = dict.messagesTitle;
  $("#adminView .page-heading h1").textContent = dict.adminTitle;
  $("#adminAccess").textContent = dict.adminBtn;
}

$$("[data-view]").forEach(b => b.addEventListener("click", () => {
  if (b.dataset.view === "feed" && !b.dataset.category) {
    currentAudience = "";
    $$(".audience-nav button").forEach(x => x.classList.remove("active"));
  }
  showView(b.dataset.view);
}));

$$("[data-category]").forEach(b => b.addEventListener("click", () => {
  const selected = b.dataset.category;
  currentAudience = currentAudience === selected ? "" : selected;
  currentFilter = "Барлығы";
  $$("[data-filter]").forEach(x => x.classList.toggle("active", x.dataset.filter === "Барлығы"));
  $$(".audience-nav button").forEach(x => x.classList.toggle("active", x.dataset.category === currentAudience));
  $(".audience-nav").classList.remove("open");
  openSectionDashboards.feed = true;
  toast(currentAudience ? `${currentAudience} дашборды ашылды` : "Барлық санаттар көрсетілді");
  showView("feed");
}));

$("#accountBtn").addEventListener("click", () => showView("profile"));

$("#googleLogin").addEventListener("click", () => {
  $("#loginModal").hidden = true;
  currentUser = true;
  $("#accountBtn").textContent = "♙ Ақнұр";
  toast("Демо профиль ашылды");
  showView("profile");
});

$$("[data-close]").forEach(b => b.addEventListener("click", () => $(`#${b.dataset.close}`).hidden = true));
["loginModal", "commentsModal"].forEach(id => {
  $(`#${id}`).addEventListener("click", e => {
    if (e.target.id === id) e.currentTarget.hidden = true;
  });
});

$$("[data-filter]").forEach(b => {
  b.onclick = () => {
    currentFilter = b.dataset.filter;
    currentAudience = "";
    $$(".audience-nav button").forEach(x => x.classList.remove("active"));
    $$("[data-filter]").forEach(x => x.classList.toggle("active", x === b));
    renderAllDashboards();
    renderPosts();
  };
});

$("#photoInput").addEventListener("change", e => {
  const f = e.target.files[0];
  if (!f) return;
  if (f.size > 5 * 1024 * 1024) {
    toast("Файл көлемі 5 MB-тан аспауы керек");
    e.target.value = "";
    return;
  }
  const reader = new FileReader();
  reader.onload = () => {
    uploadedImage = String(reader.result || "");
    const img = $("#imagePreview");
    img.src = uploadedImage;
    img.hidden = false;
    $(".upload-box .upload-symbol").hidden = true;
    $(".upload-box b").textContent = f.name;
  };
  reader.readAsDataURL(f);
});

$("#postForm").addEventListener("submit", async e => {
  e.preventDefault();
  const text = $("#postText").value.trim();
  if (text.length < 5) {
    toast("Пікір кемінде 5 таңбадан тұруы керек");
    return;
  }

  const category = $("#category").value;
  const place = $("#district").value.trim() || "Қызылорда";
  const localId = Date.now();

  posts.unshift({
    id: localId,
    title: text.length > 48 ? `${text.slice(0, 48)}…` : text,
    text,
    category,
    place,
    author: currentUser ? "Ақнұр" : "Қонақ",
    date: "Бүгін",
    likes: 0,
    comments: 0,
    reposts: 0,
    image: uploadedImage,
    commentList: []
  });

  let queueItem = mapBackendReport({ id: localId, text, category, likes: 0, comments: 0, status: "review" });
  try {
    const saved = await apiRequest("/api/reports", {
      method: "POST",
      body: JSON.stringify({ text, category, likes: 0, comments: 0 })
    });
    queueItem = mapBackendReport(saved);
  } catch {
    // Offline/demo fallback already computed via mapBackendReport.
  }
  queue.unshift(queueItem);

  e.target.reset();
  $("#imagePreview").hidden = true;
  $("#imagePreview").removeAttribute("src");
  $(".upload-box .upload-symbol").hidden = false;
  $(".upload-box b").textContent = "Сурет жүктеу";
  uploadedImage = "";
  toast("Пікір жарияланды және тексеру кезегіне қосылды");
  showView("feed");
});

$$(".map-pin").forEach(pin => pin.addEventListener("click", () => {
  const issue = pin.dataset.issue || "Қаладағы мәселе";
  if (pin.closest("#homeMapPreview")) showView("map");
  $("#popupTitle").textContent = issue;
  $("#mapPopup").classList.add("show");
}));

$("#closePopup").onclick = () => $("#mapPopup").classList.remove("show");
$("#aiMapBtn").onclick = () => { $("#aiSummary").hidden = !$("#aiSummary").hidden; };
$("#mapSearch").addEventListener("keydown", e => {
  if (e.key === "Enter") toast(`Іздеу: ${e.target.value} · демо карта`);
});

$("#zoomIn").onclick = () => {
  zoom = Math.min(1.35, zoom + 0.1);
  $("#mapCanvas").style.backgroundSize = `${100 * zoom}% ${100 * zoom}%`;
};
$("#zoomOut").onclick = () => {
  zoom = Math.max(0.8, zoom - 0.1);
  $("#mapCanvas").style.backgroundSize = `${100 * zoom}% ${100 * zoom}%`;
};

$$("[data-chat]").forEach(b => {
  b.onclick = () => {
    $$(".chat-contact").forEach(x => x.classList.toggle("active", x === b));
    $("#chatTitle").textContent = b.dataset.chat;
    $("#chatMessages").innerHTML = `<div class="message received">Сәлеметсіз бе! ${escapeHTML(b.dataset.chat)} тақырыбын талқылайық.<small>Бүгін</small></div>`;
    renderAllDashboards();
  };
});

$("#chatForm").addEventListener("submit", e => {
  e.preventDefault();
  const input = $("#chatInput");
  if (!input.value.trim()) return;
  const div = document.createElement("div");
  div.className = "message sent";
  div.textContent = input.value;
  const time = document.createElement("small");
  time.textContent = "Қазір";
  div.append(time);
  $("#chatMessages").append(div);
  input.value = "";
  $("#chatMessages").scrollTop = $("#chatMessages").scrollHeight;
  renderAllDashboards();
});

$("#logoutBtn").onclick = () => {
  currentUser = false;
  $("#accountBtn").textContent = (I18N[$("#language").value] || I18N["Қазақ"]).accountBtn;
  toast("Демо аккаунттан шықтыңыз");
  showView("home");
};

$("#settingsBtn").onclick = () => toast("Параметрлер демо режимде");

$("#adminAccess").onclick = () => {
  const ok = confirm("Әкімші панелін демо режимде ашасыз ба? Бұл нақты қорғалған авторизация емес.");
  if (ok) showView("admin");
};

$("#reanalyzeBtn").onclick = () => {
  queue.forEach(q => {
    const ai = analyzeReport(q);
    q.category = ai.category;
    q.score = ai.score;
    q.priority = ai.priority;
  });
  renderQueue();
  renderAllDashboards();
  toast("Демо AI сұрыптауы жаңартылды");
};

$("#globalSearch").addEventListener("keydown", e => {
  if (e.key === "Enter") {
    currentSearch = e.target.value.trim().toLowerCase();
    currentFilter = "Барлығы";
    currentAudience = "";
    $$(".audience-nav button").forEach(x => x.classList.remove("active"));
    $$("[data-filter]").forEach(x => x.classList.toggle("active", x.dataset.filter === "Барлығы"));
    showView("feed");
  }
});

$("#globalSearch").addEventListener("input", e => {
  if (!e.target.value.trim() && currentSearch) {
    currentSearch = "";
    if (currentView === "feed") renderPosts();
  }
});

$("#language").addEventListener("change", e => applyLanguage(e.target.value));
$("#mobileMenu").onclick = () => $(".audience-nav").classList.toggle("open");

renderAllDashboards();
renderPosts();
syncQueueFromBackend();
