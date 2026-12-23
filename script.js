// ===== EDIT YOUR DETAILS HERE =====
const PHONE = "79956537367"; // contact phone number

// Edit price, unit and names here. For a real photo, put it in the images
// folder and set image: "images/yourfile.jpg". Empty = drawn jar.
const PRODUCTS = [
  { type: "oil", en: "Groundnut oil", te: "వేరుశనగ నూనె", unit: "1 L", price: 280, color: "#e3a008", image: "images/oil-bottle.png" },
  { type: "oil", en: "Sesame oil", te: "నువ్వుల నూనె", unit: "1 L", price: 420, color: "#92400e", image: "images/oil-bottle.png" },
  { type: "oil", en: "Coconut oil", te: "కొబ్బరి నూనె", unit: "1 L", price: 380, color: "#d9d3b0", image: "images/coconut-oil.jpg" },
  { type: "oil", en: "Castor oil", te: "ఆముదం నూనె", unit: "1 L", price: 340, color: "#c99b38", image: "" },
  { type: "pickle", en: "Mango avakaya", te: "మామిడి ఆవకాయ", prices: [{ unit: "500 g", price: 200 }, { unit: "1 kg", price: 400 }], color: "#c2410c", image: "images/avakaya.jpg" },
  { type: "pickle", en: "Gongura pickle", te: "గోంగూర పచ్చడి", prices: [{ unit: "500 g", price: 200 }, { unit: "1 kg", price: 400 }], color: "#3f6212", image: "images/gongura-pickle.jpg" },
  { type: "pickle", en: "Tomato pickle", te: "టమాటా పచ్చడి", prices: [{ unit: "500 g", price: 200 }, { unit: "1 kg", price: 400 }], color: "#b91c1c", image: "images/tomato-pickle.jpg" },
  { type: "pickle", en: "Lemon pickle", te: "నిమ్మకాయ పచ్చడి", prices: [{ unit: "500 g", price: 200 }, { unit: "1 kg", price: 400 }], color: "#ca8a04", image: "images/tomato-pickle.jpg" },
  { type: "pickle", en: "Red chilli pickle", te: "పండు మిరపకాయ పచ్చడి", prices: [{ unit: "500 g", price: 200 }, { unit: "1 kg", price: 400 }], color: "#b91c1c", image: "images/tomato-pickle.jpg" },
  { type: "pickle", en: "Amla pickle", te: "ఉసిరికాయ పచ్చడి", prices: [{ unit: "500 g", price: 200 }, { unit: "1 kg", price: 400 }], color: "#65a30d", image: "images/tomato-pickle.jpg" },
  { type: "pickle", en: "Ginger pickle", te: "అల్లం పచ్చడి", prices: [{ unit: "500 g", price: 200 }, { unit: "1 kg", price: 400 }], color: "#92400e", image: "images/tomato-pickle.jpg" },
  { type: "pickle", en: "Garlic pickle", te: "వెల్లుల్లి పచ్చడి", prices: [{ unit: "500 g", price: 200 }, { unit: "1 kg", price: 400 }], color: "#c2410c", image: "images/tomato-pickle.jpg" }
];
const CATEGORIES = [
  { type: "oil", en: "Traditional Oils", te: "సాంప్రదాయ నూనెలు" },
  { type: "pickle", en: "Homemade Pickles", te: "ఇంట్లో చేసిన పచ్చళ్ళు" }
];
const PICKLE_PREVIEW = 4; // number of pickles shown before clicking "View more"

// Preparation steps: add a real photo path in `image` (e.g. "images/oil-step1.jpg").
const PROCESS_STEPS = {
  oil: [
    { en: "1. Select seeds or coconuts", te: "1. గింజలు లేదా కొబ్బరిని ఎంచుకోవడం", image: "" },
    { en: "2. Clean raw materials", te: "2. ముడి పదార్థాలను శుభ్రం చేయడం", image: "" },
    { en: "3. Cold-press extraction", te: "3. గానుగ ద్వారా నూనె తీయడం", image: "" },
    { en: "4. Filter & bottle the oil", te: "4. వడపోసి సీసాలలో నింపడం", image: "" }
  ],
  pickle: [
    { en: "1. Choose fresh ingredients", te: "1. తాజా పదార్థాలను ఎంచుకోవడం", image: "" },
    { en: "2. Wash and dry them", te: "2. శుభ్రంగా కడిగి ఆరబెట్టడం", image: "" },
    { en: "3. Grind spices & mix oil", te: "3. మసాలాలు దంచి నూనె కలపడం", image: "" },
    { en: "4. Rest & pack in jars", te: "4. ఊరబెట్టి జాడీలలో ప్యాక్ చేయడం", image: "" }
  ]
};

// ==================================

const $ = id => document.getElementById(id);
let lang = "en", filter = "all", processTab = "oil", showAllPickles = false;
const validPhone = /^[6-9]\d{9}$/.test(PHONE);
const t = (en, te) => (lang === "en" ? en : te);

function art(p) {
  if (p.type === "oil") {
    return `<svg viewBox="0 0 100 100" aria-hidden="true">
      <rect x="41" y="10" width="18" height="10" rx="2" fill="#c79e6d"/>
      <rect x="40" y="20" width="20" height="14" fill="#e8ecef"/>
      <path d="M40 34h20q15 6 15 20v30a8 8 0 0 1-8 8H33a8 8 0 0 1-8-8V54q0-14 15-20z" fill="${p.color}" opacity=".9"/>
      <path d="M31 54q0-9 10-14v44a4 4 0 0 1-4-4V54z" fill="#fff" opacity=".28"/>
      <ellipse cx="50" cy="89" rx="20" ry="3" fill="#000" opacity=".1"/>
    </svg>`;
  }
  return `<svg viewBox="0 0 100 100" aria-hidden="true">
    <ellipse cx="50" cy="88" rx="30" ry="5" fill="#000" opacity=".12"/>
    <path d="M22 46c0-6 5-10 10-12h36c5 2 10 6 10 12v28c0 10-12 16-28 16s-28-6-28-16z" fill="#ede4d2" stroke="#8a5a32" stroke-width="2"/>
    <path d="M22 46h56v12c-14 6-42 6-56 0z" fill="#9a6332"/>
    <ellipse cx="50" cy="34" rx="24" ry="11" fill="#ede4d2" stroke="#8a5a32" stroke-width="2.5"/>
    <ellipse cx="50" cy="34" rx="18" ry="7.5" fill="${p.color}"/>
    <ellipse cx="44" cy="32" rx="6" ry="2.5" fill="#fff" opacity=".25"/>
  </svg>`;
}

function renderProducts() {
  const visibleCats = filter === "all" ? CATEGORIES : CATEGORIES.filter(c => c.type === filter);
  $("products").innerHTML = visibleCats.map(cat => {
    const allItems = PRODUCTS.filter(p => p.type === cat.type);
    const hasMore = cat.type === "pickle" && allItems.length > PICKLE_PREVIEW;
    const shownItems = (hasMore && !showAllPickles) ? allItems.slice(0, PICKLE_PREVIEW) : allItems;
    const cards = shownItems.map(p => {
      const priceHtml = p.prices
        ? `<div class="price-list">${p.prices.map(pr => `<div class="price-row"><span>${pr.unit}</span><b>₹${pr.price}</b></div>`).join("")}</div>`
        : `<p>${p.unit}</p><div class="price"><b>₹${p.price}</b></div>`;
      return `
      <article class="item">
        <div class="item-media">
          ${p.image ? `<img src="${p.image}" alt="${t(p.en, p.te)}">` : art(p)}
        </div>
        <div>
          <h3>${t(p.en, p.te)}</h3>
          ${priceHtml}
        </div>
      </article>`;
    }).join("");
    const moreBtn = hasMore ? `
      <div class="view-more-wrap">
        <button type="button" class="view-more-btn" id="togglePickles" aria-expanded="${showAllPickles}">
          ${showAllPickles ? t("Show less", "తక్కువ చూపండి") : t("View more", "మరిన్ని చూడండి")}
        </button>
      </div>` : "";
    return `
      <div class="menu-group">
        <h3 class="menu-cat-title">${t(cat.en, cat.te)}</h3>
        <div class="cards">${cards}</div>
        ${moreBtn}
      </div>`;
  }).join("");
}

function renderProcess() {
  const steps = PROCESS_STEPS[processTab] || [];
  $("processSteps").innerHTML = steps.map(s => `
    <div class="process-card">
      <div class="process-arch">
        ${s.image ? `<img src="${s.image}" alt="${t(s.en, s.te)}">` : `<span>${t("Photo coming soon", "ఫోటో త్వరలో")}</span>`}
      </div>
      <p class="process-step-label">${t(s.en, s.te)}</p>
    </div>`).join("");
}

function syncHeaderOffset() {
  const h = document.querySelector("header").offsetHeight;
  document.documentElement.style.scrollPaddingTop = h + "px";
}

function setLanguage(next) {
  lang = next;
  document.documentElement.lang = lang;
  document.title = t(
    "Subbalamma Oil & Floor Mill | Andhra Pickles and Oils, Konaseema",
    "సుబ్బలమ్మ ఆయిల్ & పిండి మిల్లు | కోనసీమ ఆంధ్ర పచ్చళ్ళు, నూనెలు"
  );
  document.querySelectorAll("[data-en]").forEach(el => el.textContent = el.dataset[lang]);
  document.querySelectorAll("[data-alt-en]").forEach(el => el.alt = el.dataset[lang === "en" ? "altEn" : "altTe"]);
  $("lang").textContent = t("తెలుగు", "English");
  renderProducts();
  renderProcess();
  syncHeaderOffset();
}

document.addEventListener("click", e => {
  const b = e.target.closest("button, nav a");
  if (!b) return;
  const { filter: f, process: pr } = b.dataset;
  if (f) {
    filter = f;
    document.querySelectorAll("[data-filter]").forEach(x => x.setAttribute("aria-pressed", x === b));
    renderProducts();
  }
  if (pr) {
    processTab = pr;
    document.querySelectorAll("[data-process]").forEach(x => x.setAttribute("aria-pressed", x === b));
    renderProcess();
  }
  if (b.id === "togglePickles") {
    showAllPickles = !showAllPickles;
    renderProducts();
  }
  if (b.id === "navBtn") b.setAttribute("aria-expanded", $("nav").classList.toggle("open"));
  if (b.matches("nav a")) { $("nav").classList.remove("open"); $("navBtn").setAttribute("aria-expanded", "false"); }
  if (b.id === "lang") setLanguage(t("te", "en"));
});

window.addEventListener("resize", syncHeaderOffset);
$("phone").textContent = PHONE;
if (validPhone) $("phone").href = "tel:+91" + PHONE;
$("year").textContent = new Date().getFullYear();
setLanguage("en");
