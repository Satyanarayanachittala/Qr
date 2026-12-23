// ===== EDIT YOUR DETAILS HERE =====
const PHONE = "79956537367"; // contact phone number

// Edit price, unit and names here. For a real photo, put it in the images
// folder and set image: "images/yourfile.jpg". Empty = drawn jar.
const PRODUCTS = [
  { type: "oil", en: "Groundnut oil", te: "వేరుశనగ నూనె", unit: "1 L", price: 280, color: "#e3a008", image: "" },
  { type: "oil", en: "Sesame oil", te: "నువ్వుల నూనె", unit: "1 L", price: 420, color: "#92400e", image: "" },
  { type: "oil", en: "Coconut oil", te: "కొబ్బరి నూనె", unit: "1 L", price: 380, color: "#d9d3b0", image: "" },
  { type: "oil", en: "Castor oil", te: "ఆముదం నూనె", unit: "1 L", price: 340, color: "#a16207", image: "" },
  { type: "pickle", en: "Mango avakaya", te: "మామిడి ఆవకాయ", unit: "500 g", price: 250, color: "#c2410c", image: "" },
  { type: "pickle", en: "Gongura pickle", te: "గోంగూర పచ్చడి", unit: "500 g", price: 220, color: "#3f6212", image: "" },
  { type: "pickle", en: "Tomato pickle", te: "టమాటా పచ్చడి", unit: "500 g", price: 200, color: "#b91c1c", image: "" },
  { type: "pickle", en: "Lemon pickle", te: "నిమ్మకాయ పచ్చడి", unit: "500 g", price: 180, color: "#ca8a04", image: "" }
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
    { en: "4. Filter the oil", te: "4. నూనెను వడపోయడం", image: "" },
    { en: "5. Check quality", te: "5. నాణ్యతను తనిఖీ చేయడం", image: "" },
    { en: "6. Bottle it", te: "6. సీసాలలో నింపడం", image: "" }
  ],
  pickle: [
    { en: "1. Choose fresh ingredients", te: "1. తాజా పదార్థాలను ఎంచుకోవడం", image: "" },
    { en: "2. Wash and dry them", te: "2. శుభ్రంగా కడిగి ఆరబెట్టడం", image: "" },
    { en: "3. Roast and grind spices", te: "3. మసాలాలు వేయించి దంచడం", image: "" },
    { en: "4. Mix with cold-pressed oil", te: "4. గానుగ నూనెతో కలపడం", image: "" },
    { en: "5. Rest and check taste", te: "5. ఊరబెట్టి రుచిని చూడటం", image: "" },
    { en: "6. Fill into jars and pack", te: "6. జాడీలలో నింపి ప్యాక్ చేయడం", image: "" }
  ]
};

// Gallery: add these photos to the images folder to replace the drawings.
const GALLERY = ["images/photo1.jpg", "images/photo2.jpg", "images/photo3.jpg", "images/photo4.jpg"];
// ==================================

const $ = id => document.getElementById(id);
let lang = "en", filter = "all", processTab = "oil", showAllPickles = false;
const validPhone = /^[6-9]\d{9}$/.test(PHONE);
const t = (en, te) => (lang === "en" ? en : te);

function art(p) {
  const shape = p.type === "oil"
    ? `<rect x="38" y="4" width="24" height="16" fill="#1f4d2b"/><path d="M40 20h20v20q20 10 20 30v48H20V70q0-20 20-30z" fill="${p.color}"/>`
    : `<rect x="26" y="20" width="48" height="16" fill="#a3241c"/><rect x="16" y="36" width="68" height="82" rx="14" fill="${p.color}"/>`;
  return `<svg viewBox="0 0 100 120" aria-hidden="true">${shape}<rect x="28" y="66" width="44" height="28" fill="#fbfdf4"/><circle cx="50" cy="80" r="8" fill="${p.color}"/></svg>`;
}

function renderProducts() {
  const visibleCats = filter === "all" ? CATEGORIES : CATEGORIES.filter(c => c.type === filter);
  $("products").innerHTML = visibleCats.map(cat => {
    const allItems = PRODUCTS.filter(p => p.type === cat.type);
    const hasMore = cat.type === "pickle" && allItems.length > PICKLE_PREVIEW;
    const shownItems = (hasMore && !showAllPickles) ? allItems.slice(0, PICKLE_PREVIEW) : allItems;
    const cards = shownItems.map(p => `
      <article class="item">
        ${p.image ? `<img src="${p.image}" alt="${t(p.en, p.te)}">` : art(p)}
        <div>
          <h3>${t(p.en, p.te)}</h3>
          <p>${p.unit}</p>
          <div class="price"><b>₹${p.price}</b></div>
        </div>
      </article>`).join("");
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

GALLERY.forEach((src, n) => {
  const figure = document.createElement("figure"), img = new Image();
  img.alt = "Subbalamma Oil & Floor Mill photo " + (n + 1);
  img.dataset.altEn = "Subbalamma Oil & Floor Mill photo " + (n + 1);
  img.dataset.altTe = "సుబ్బలమ్మ ఆయిల్ & పిండి మిల్లు చిత్రం " + (n + 1);
  img.onerror = () => figure.innerHTML = art(PRODUCTS[[0, 1, 4, 5][n % 4]]);
  img.src = src;
  figure.append(img);
  $("photos").append(figure);
});
window.addEventListener("resize", syncHeaderOffset);
$("phone").textContent = PHONE;
if (validPhone) $("phone").href = "tel:+91" + PHONE;
$("year").textContent = new Date().getFullYear();
setLanguage("en");
