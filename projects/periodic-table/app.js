// Theme sync with main site
const THEME_KEY = "shylenien-theme";
const rootEl = document.documentElement;
const savedTheme = localStorage.getItem(THEME_KEY);
const initialTheme =
  savedTheme || (window.matchMedia("(prefers-color-scheme: light)").matches ? "light" : "dark");
rootEl.dataset.theme = initialTheme;

const I18N = {
  en: {
    title: "Periodic Table of Elements",
    subtitle: 'Interactive chemistry explorer · press <code>/</code> to search, click any element for orbitals & configuration.',
    searchPlaceholder: "Name, symbol, or #...",
    blockLabel: "Block:",
    stateLabel: "State (25°C):",
    reset: "Reset",
    states: { solid: "Solid", liquid: "Liquid", gas: "Gas" },
    specConfig: "Electron Configuration",
    specGroup: "Group / Period",
    specState: "Standard State (25°C)",
    specShells: "Electrons per Shell",
    massPrefix: "Mass",
    blockSuffix: "-block",
    footerNote: "IUPAC Standard Atomic Weights · Built by shylenien",
    categories: {
      "alkali-metal": "Alkali Metals",
      "alkaline-earth-metal": "Alkaline Earth Metals",
      "lanthanoid": "Lanthanoids",
      "actinoid": "Actinoids",
      "transition-metal": "Transition Metals",
      "post-transition-metal": "Post-Transition Metals",
      "metalloid": "Metalloids",
      "other-nonmetal": "Other Nonmetals",
      "noble-gas": "Noble Gases",
      "unknown": "Unknown"
    }
  },
  vi: {
    title: "Bảng Tuần Hoàn Nguyên Tố Hóa Học",
    subtitle: 'Khám phá trực quan · nhấn <code>/</code> để tìm, chọn nguyên tố để xem quỹ đạo & cấu hình electron.',
    searchPlaceholder: "Tên, ký hiệu hoặc số hiệu...",
    blockLabel: "Phân lớp:",
    stateLabel: "Trạng thái (25°C):",
    reset: "Đặt lại",
    states: { solid: "Rắn", liquid: "Lỏng", gas: "Khí" },
    specConfig: "Cấu hình Electron",
    specGroup: "Nhóm / Chu kỳ",
    specState: "Trạng thái chuẩn (25°C)",
    specShells: "Electron theo lớp",
    massPrefix: "NTK",
    blockSuffix: " (khối)",
    footerNote: "Nguyên tử khối chuẩn IUPAC · Thiết kế bởi shylenien",
    categories: {
      "alkali-metal": "Kim loại kiềm",
      "alkaline-earth-metal": "Kim loại kiềm thổ",
      "lanthanoid": "Họ Lanthan",
      "actinoid": "Họ Actini",
      "transition-metal": "Kim loại chuyển tiếp",
      "post-transition-metal": "Kim loại hậu chuyển tiếp",
      "metalloid": "Á kim",
      "other-nonmetal": "Phi kim khác",
      "noble-gas": "Khí hiếm",
      "unknown": "Chưa xác định"
    }
  }
};

const VI_NAMES = {
  1: "Hydro", 2: "Heli", 3: "Liti", 4: "Beri", 5: "Bo", 6: "Cacbon", 7: "Nitơ", 8: "Oxy",
  9: "Flo", 10: "Neon", 11: "Natri", 12: "Magie", 13: "Nhôm", 14: "Silic", 15: "Photpho",
  16: "Lưu huỳnh", 17: "Clo", 18: "Argon", 19: "Kali", 20: "Canxi", 24: "Crom", 25: "Mangan",
  26: "Sắt", 27: "Coban", 28: "Niken", 29: "Đồng", 30: "Kẽm", 33: "Asen", 34: "Selen",
  35: "Brom", 47: "Bạc", 50: "Thiếc", 51: "Antimon", 53: "Iốt", 56: "Bari", 74: "Vonfram",
  78: "Bạch kim", 79: "Vàng", 80: "Thủy ngân", 82: "Chì", 86: "Radon", 88: "Radi", 92: "Urani"
};

// [atomicNumber, symbol, name, atomicMass, category, column, row, electronShells]
const ELEMENTS = [
  [1,"H","Hydrogen","1.008","other-nonmetal",1,1,[1]],
  [2,"He","Helium","4.0026","noble-gas",18,1,[2]],
  [3,"Li","Lithium","6.94","alkali-metal",1,2,[2,1]],
  [4,"Be","Beryllium","9.0122","alkaline-earth-metal",2,2,[2,2]],
  [5,"B","Boron","10.81","metalloid",13,2,[2,3]],
  [6,"C","Carbon","12.011","other-nonmetal",14,2,[2,4]],
  [7,"N","Nitrogen","14.007","other-nonmetal",15,2,[2,5]],
  [8,"O","Oxygen","15.999","other-nonmetal",16,2,[2,6]],
  [9,"F","Fluorine","18.998","other-nonmetal",17,2,[2,7]],
  [10,"Ne","Neon","20.18","noble-gas",18,2,[2,8]],
  [11,"Na","Sodium","22.99","alkali-metal",1,3,[2,8,1]],
  [12,"Mg","Magnesium","24.305","alkaline-earth-metal",2,3,[2,8,2]],
  [13,"Al","Aluminium","26.982","post-transition-metal",13,3,[2,8,3]],
  [14,"Si","Silicon","28.085","metalloid",14,3,[2,8,4]],
  [15,"P","Phosphorus","30.974","other-nonmetal",15,3,[2,8,5]],
  [16,"S","Sulfur","32.06","other-nonmetal",16,3,[2,8,6]],
  [17,"Cl","Chlorine","35.45","other-nonmetal",17,3,[2,8,7]],
  [18,"Ar","Argon","39.948","noble-gas",18,3,[2,8,8]],
  [19,"K","Potassium","39.098","alkali-metal",1,4,[2,8,8,1]],
  [20,"Ca","Calcium","40.078","alkaline-earth-metal",2,4,[2,8,8,2]],
  [21,"Sc","Scandium","44.956","transition-metal",3,4,[2,8,9,2]],
  [22,"Ti","Titanium","47.867","transition-metal",4,4,[2,8,10,2]],
  [23,"V","Vanadium","50.942","transition-metal",5,4,[2,8,11,2]],
  [24,"Cr","Chromium","51.996","transition-metal",6,4,[2,8,13,1]],
  [25,"Mn","Manganese","54.938","transition-metal",7,4,[2,8,13,2]],
  [26,"Fe","Iron","55.845","transition-metal",8,4,[2,8,14,2]],
  [27,"Co","Cobalt","58.933","transition-metal",9,4,[2,8,15,2]],
  [28,"Ni","Nickel","58.693","transition-metal",10,4,[2,8,16,2]],
  [29,"Cu","Copper","63.546","transition-metal",11,4,[2,8,18,1]],
  [30,"Zn","Zinc","65.38","transition-metal",12,4,[2,8,18,2]],
  [31,"Ga","Gallium","69.723","post-transition-metal",13,4,[2,8,18,3]],
  [32,"Ge","Germanium","72.63","metalloid",14,4,[2,8,18,4]],
  [33,"As","Arsenic","74.922","metalloid",15,4,[2,8,18,5]],
  [34,"Se","Selenium","78.971","other-nonmetal",16,4,[2,8,18,6]],
  [35,"Br","Bromine","79.904","other-nonmetal",17,4,[2,8,18,7]],
  [36,"Kr","Krypton","83.798","noble-gas",18,4,[2,8,18,8]],
  [37,"Rb","Rubidium","85.468","alkali-metal",1,5,[2,8,18,8,1]],
  [38,"Sr","Strontium","87.62","alkaline-earth-metal",2,5,[2,8,18,8,2]],
  [39,"Y","Yttrium","88.906","transition-metal",3,5,[2,8,18,9,2]],
  [40,"Zr","Zirconium","91.224","transition-metal",4,5,[2,8,18,10,2]],
  [41,"Nb","Niobium","92.906","transition-metal",5,5,[2,8,18,12,1]],
  [42,"Mo","Molybdenum","95.95","transition-metal",6,5,[2,8,18,13,1]],
  [43,"Tc","Technetium","(98)","transition-metal",7,5,[2,8,18,13,2]],
  [44,"Ru","Ruthenium","101.07","transition-metal",8,5,[2,8,18,15,1]],
  [45,"Rh","Rhodium","102.91","transition-metal",9,5,[2,8,18,16,1]],
  [46,"Pd","Palladium","106.42","transition-metal",10,5,[2,8,18,18]],
  [47,"Ag","Silver","107.87","transition-metal",11,5,[2,8,18,18,1]],
  [48,"Cd","Cadmium","112.41","transition-metal",12,5,[2,8,18,18,2]],
  [49,"In","Indium","114.82","post-transition-metal",13,5,[2,8,18,18,3]],
  [50,"Sn","Tin","118.71","post-transition-metal",14,5,[2,8,18,18,4]],
  [51,"Sb","Antimony","121.76","metalloid",15,5,[2,8,18,18,5]],
  [52,"Te","Tellurium","127.6","metalloid",16,5,[2,8,18,18,6]],
  [53,"I","Iodine","126.9","other-nonmetal",17,5,[2,8,18,18,7]],
  [54,"Xe","Xenon","131.29","noble-gas",18,5,[2,8,18,18,8]],
  [55,"Cs","Caesium","132.91","alkali-metal",1,6,[2,8,18,18,8,1]],
  [56,"Ba","Barium","137.33","alkaline-earth-metal",2,6,[2,8,18,18,8,2]],
  [57,"La","Lanthanum","138.91","lanthanoid",4,9,[2,8,18,18,9,2]],
  [58,"Ce","Cerium","140.12","lanthanoid",5,9,[2,8,18,19,9,2]],
  [59,"Pr","Praseodymium","140.91","lanthanoid",6,9,[2,8,18,21,8,2]],
  [60,"Nd","Neodymium","144.24","lanthanoid",7,9,[2,8,18,22,8,2]],
  [61,"Pm","Promethium","(145)","lanthanoid",8,9,[2,8,18,23,8,2]],
  [62,"Sm","Samarium","150.36","lanthanoid",9,9,[2,8,18,24,8,2]],
  [63,"Eu","Europium","151.96","lanthanoid",10,9,[2,8,18,25,8,2]],
  [64,"Gd","Gadolinium","157.25","lanthanoid",11,9,[2,8,18,25,9,2]],
  [65,"Tb","Terbium","158.93","lanthanoid",12,9,[2,8,18,27,8,2]],
  [66,"Dy","Dysprosium","162.5","lanthanoid",13,9,[2,8,18,28,8,2]],
  [67,"Ho","Holmium","164.93","lanthanoid",14,9,[2,8,18,29,8,2]],
  [68,"Er","Erbium","167.26","lanthanoid",15,9,[2,8,18,30,8,2]],
  [69,"Tm","Thulium","168.93","lanthanoid",16,9,[2,8,18,31,8,2]],
  [70,"Yb","Ytterbium","173.05","lanthanoid",17,9,[2,8,18,32,8,2]],
  [71,"Lu","Lutetium","174.97","lanthanoid",18,9,[2,8,18,32,9,2]],
  [72,"Hf","Hafnium","178.49","transition-metal",4,6,[2,8,18,32,10,2]],
  [73,"Ta","Tantalum","180.95","transition-metal",5,6,[2,8,18,32,11,2]],
  [74,"W","Tungsten","183.84","transition-metal",6,6,[2,8,18,32,12,2]],
  [75,"Re","Rhenium","186.21","transition-metal",7,6,[2,8,18,32,13,2]],
  [76,"Os","Osmium","190.23","transition-metal",8,6,[2,8,18,32,14,2]],
  [77,"Ir","Iridium","192.22","transition-metal",9,6,[2,8,18,32,15,2]],
  [78,"Pt","Platinum","195.08","transition-metal",10,6,[2,8,18,32,17,1]],
  [79,"Au","Gold","196.97","transition-metal",11,6,[2,8,18,32,18,1]],
  [80,"Hg","Mercury","200.59","transition-metal",12,6,[2,8,18,32,18,2]],
  [81,"Tl","Thallium","204.38","post-transition-metal",13,6,[2,8,18,32,18,3]],
  [82,"Pb","Lead","207.2","post-transition-metal",14,6,[2,8,18,32,18,4]],
  [83,"Bi","Bismuth","208.98","post-transition-metal",15,6,[2,8,18,32,18,5]],
  [84,"Po","Polonium","(209)","post-transition-metal",16,6,[2,8,18,32,18,6]],
  [85,"At","Astatine","(210)","metalloid",17,6,[2,8,18,32,18,7]],
  [86,"Rn","Radon","(222)","noble-gas",18,6,[2,8,18,32,18,8]],
  [87,"Fr","Francium","(223)","alkali-metal",1,7,[2,8,18,32,18,8,1]],
  [88,"Ra","Radium","(226)","alkaline-earth-metal",2,7,[2,8,18,32,18,8,2]],
  [89,"Ac","Actinium","(227)","actinoid",4,10,[2,8,18,32,18,9,2]],
  [90,"Th","Thorium","232.04","actinoid",5,10,[2,8,18,32,18,10,2]],
  [91,"Pa","Protactinium","231.04","actinoid",6,10,[2,8,18,32,20,9,2]],
  [92,"U","Uranium","238.03","actinoid",7,10,[2,8,18,32,21,9,2]],
  [93,"Np","Neptunium","(237)","actinoid",8,10,[2,8,18,32,22,9,2]],
  [94,"Pu","Plutonium","(244)","actinoid",9,10,[2,8,18,32,24,8,2]],
  [95,"Am","Americium","(243)","actinoid",10,10,[2,8,18,32,25,8,2]],
  [96,"Cm","Curium","(247)","actinoid",11,10,[2,8,18,32,25,9,2]],
  [97,"Bk","Berkelium","(247)","actinoid",12,10,[2,8,18,32,27,8,2]],
  [98,"Cf","Californium","(251)","actinoid",13,10,[2,8,18,32,28,8,2]],
  [99,"Es","Einsteinium","(252)","actinoid",14,10,[2,8,18,32,29,8,2]],
  [100,"Fm","Fermium","(257)","actinoid",15,10,[2,8,18,32,30,8,2]],
  [101,"Md","Mendelevium","(258)","actinoid",16,10,[2,8,18,32,31,8,2]],
  [102,"No","Nobelium","(259)","actinoid",17,10,[2,8,18,32,32,8,2]],
  [103,"Lr","Lawrencium","(266)","actinoid",18,10,[2,8,18,32,32,8,3]],
  [104,"Rf","Rutherfordium","(267)","transition-metal",4,7,[2,8,18,32,32,10,2]],
  [105,"Db","Dubnium","(268)","transition-metal",5,7,[2,8,18,32,32,11,2]],
  [106,"Sg","Seaborgium","(269)","transition-metal",6,7,[2,8,18,32,32,12,2]],
  [107,"Bh","Bohrium","(270)","transition-metal",7,7,[2,8,18,32,32,13,2]],
  [108,"Hs","Hassium","(277)","transition-metal",8,7,[2,8,18,32,32,14,2]],
  [109,"Mt","Meitnerium","(278)","unknown",9,7,[2,8,18,32,32,15,2]],
  [110,"Ds","Darmstadtium","(281)","unknown",10,7,[2,8,18,32,32,17,1]],
  [111,"Rg","Roentgenium","(282)","unknown",11,7,[2,8,18,32,32,17,2]],
  [112,"Cn","Copernicium","(285)","transition-metal",12,7,[2,8,18,32,32,18,2]],
  [113,"Nh","Nihonium","(286)","unknown",13,7,[2,8,18,32,32,18,3]],
  [114,"Fl","Flerovium","(289)","post-transition-metal",14,7,[2,8,18,32,32,18,4]],
  [115,"Mc","Moscovium","(290)","unknown",15,7,[2,8,18,32,32,18,5]],
  [116,"Lv","Livermorium","(293)","unknown",16,7,[2,8,18,32,32,18,6]],
  [117,"Ts","Tennessine","(294)","unknown",17,7,[2,8,18,32,32,18,7]],
  [118,"Og","Oganesson","(294)","unknown",18,7,[2,8,18,32,32,18,8]]
];

const GAS_SET = new Set([1, 2, 7, 8, 9, 10, 17, 18, 36, 54, 86]);
const LIQUID_SET = new Set([35, 80]);

function getState(n) {
  if (GAS_SET.has(n)) return "gas";
  if (LIQUID_SET.has(n)) return "liquid";
  return "solid";
}

function getBlock(n, col, row) {
  if (n === 2) return "s";
  if (row === 9 || row === 10) return "f";
  if (col <= 2) return "s";
  if (col >= 13) return "p";
  return "d";
}

function getPeriod(row) {
  if (row === 9) return 6;
  if (row === 10) return 7;
  return row;
}

const SUP = { "0":"⁰","1":"¹","2":"²","3":"³","4":"⁴","5":"⁵","6":"⁶","7":"⁷","8":"⁸","9":"⁹" };
const toSup = (num) => String(num).split("").map((c) => SUP[c]).join("");

const AUFBAU = [
  ["1s", 2], ["2s", 2], ["2p", 6], ["3s", 2], ["3p", 6],
  ["4s", 2], ["3d", 10], ["4p", 6], ["5s", 2], ["4d", 10],
  ["5p", 6], ["6s", 2], ["4f", 14], ["5d", 10], ["6p", 6],
  ["7s", 2], ["5f", 14], ["6d", 10], ["7p", 6]
];

const CONFIG_OVERRIDES = {
  24: "1s² 2s² 2p⁶ 3s² 3p⁶ 3d⁵ 4s¹",
  29: "1s² 2s² 2p⁶ 3s² 3p⁶ 3d¹⁰ 4s¹",
  41: "1s² 2s² 2p⁶ 3s² 3p⁶ 3d¹⁰ 4s² 4p⁶ 4d⁴ 5s¹",
  42: "1s² 2s² 2p⁶ 3s² 3p⁶ 3d¹⁰ 4s² 4p⁶ 4d⁵ 5s¹",
  44: "1s² 2s² 2p⁶ 3s² 3p⁶ 3d¹⁰ 4s² 4p⁶ 4d⁷ 5s¹",
  45: "1s² 2s² 2p⁶ 3s² 3p⁶ 3d¹⁰ 4s² 4p⁶ 4d⁸ 5s¹",
  46: "1s² 2s² 2p⁶ 3s² 3p⁶ 3d¹⁰ 4s² 4p⁶ 4d¹⁰",
  47: "1s² 2s² 2p⁶ 3s² 3p⁶ 3d¹⁰ 4s² 4p⁶ 4d¹⁰ 5s¹",
  57: "[Xe] 5d¹ 6s²",
  58: "[Xe] 4f¹ 5d¹ 6s²",
  64: "[Xe] 4f⁷ 5d¹ 6s²",
  78: "[Xe] 4f¹⁴ 5d⁹ 6s¹",
  79: "[Xe] 4f¹⁴ 5d¹⁰ 6s¹",
  89: "[Rn] 6d¹ 7s²",
  90: "[Rn] 6d² 7s²",
  91: "[Rn] 5f² 6d¹ 7s²",
  92: "[Rn] 5f³ 6d¹ 7s²",
  93: "[Rn] 5f⁴ 6d¹ 7s²",
  96: "[Rn] 5f⁷ 6d¹ 7s²",
  103: "[Rn] 5f¹⁴ 7s² 7p¹"
};

function getElectronConfig(n) {
  if (CONFIG_OVERRIDES[n]) return CONFIG_OVERRIDES[n];
  let rem = n;
  const parts = [];
  for (const [sub, cap] of AUFBAU) {
    if (rem <= 0) break;
    const take = Math.min(rem, cap);
    parts.push(sub + toSup(take));
    rem -= take;
  }
  return parts.join(" ");
}

// DOM refs
const tableEl = document.getElementById("periodic-table");
const keyListEl = document.getElementById("key-list");
const searchInput = document.getElementById("search-input");
const searchClear = document.getElementById("search-clear");
const langToggle = document.getElementById("lang-toggle");
const themeToggle = document.getElementById("theme-toggle");
const resetAllBtn = document.getElementById("reset-all");
const matchCountEl = document.getElementById("match-count");
const blockBtns = document.querySelectorAll("#block-filters .chip");
const stateBtns = document.querySelectorAll("#state-filters .chip");

const modalEl = document.getElementById("element-modal");
const modalCard = document.getElementById("modal-card");
const modalClose = document.getElementById("modal-close");
const modalPrev = document.getElementById("modal-prev");
const modalNext = document.getElementById("modal-next");
const modalPos = document.getElementById("modal-pos");
const modalModel = document.getElementById("modal-model");
const modalNumber = document.getElementById("modal-number");
const modalBlockBadge = document.getElementById("modal-block-badge");
const modalSymbol = document.getElementById("modal-symbol");
const modalName = document.getElementById("modal-name");
const modalCategory = document.getElementById("modal-category");
const modalMass = document.getElementById("modal-mass");
const specConfig = document.getElementById("spec-config");
const specGroupPeriod = document.getElementById("spec-group-period");
const specState = document.getElementById("spec-state");
const specShells = document.getElementById("spec-shells");

let lang = localStorage.getItem("shylenien-lang") || "vi";
let activeCategory = null;
let activeBlock = null;
let activeState = null;
let searchQuery = "";
let currentModalIndex = -1;
let lastFocusedEl = null;

// Theme button
function syncThemeBtn() {
  const isLight = rootEl.dataset.theme === "light";
  themeToggle.textContent = isLight ? "☀️ Light" : "🌙 Dark";
  themeToggle.setAttribute("aria-pressed", String(isLight));
}
syncThemeBtn();
themeToggle.addEventListener("click", () => {
  const next = rootEl.dataset.theme === "light" ? "dark" : "light";
  rootEl.dataset.theme = next;
  localStorage.setItem(THEME_KEY, next);
  syncThemeBtn();
});

// Build enriched element list & render tiles
const keyButtons = new Map();
const enriched = ELEMENTS.map(([num, sym, name, mass, cat, col, row, shells], index) => {
  const state = getState(num);
  const block = getBlock(num, col, row);
  const period = getPeriod(row);
  const group = row === 9 || row === 10 ? 3 : col;
  const config = getElectronConfig(num);
  return { index, num, sym, name, viName: VI_NAMES[num] || name, mass, cat, col, row, shells, state, block, period, group, config };
});

const elementItems = [];
const fragment = document.createDocumentFragment();
for (const el of enriched) {
  const btn = document.createElement("button");
  btn.type = "button";
  btn.className = `element ${el.cat}`;
  btn.style.gridColumn = String(el.col);
  btn.style.gridRow = String(el.row);
  btn.innerHTML = `
    <span class="atomic-number">${el.num}</span>
    <span class="state-dot" data-state="${el.state}" aria-hidden="true"></span>
    <span class="symbol">${el.sym}</span>
    <span class="name"></span>
    <span class="atomic-mass">${el.mass}</span>
  `;
  btn.addEventListener("click", () => openModal(el.index, btn));
  fragment.appendChild(btn);
  elementItems.push({ el, btn, nameEl: btn.querySelector(".name") });
}
tableEl.appendChild(fragment);

const placeholders = tableEl.querySelectorAll(".placeholder[data-filter]");
placeholders.forEach((ph) => {
  ph.addEventListener("click", () => toggleCategory(ph.dataset.filter));
});

function renderCategoryButtons() {
  keyListEl.innerHTML = "";
  keyButtons.clear();
  const cats = I18N[lang].categories;
  for (const [catKey, catLabel] of Object.entries(cats)) {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = `key-btn ${catKey}`;
    btn.textContent = catLabel;
    btn.setAttribute("aria-pressed", String(activeCategory === catKey));
    btn.addEventListener("click", () => toggleCategory(catKey));
    keyListEl.appendChild(btn);
    keyButtons.set(catKey, btn);
  }
}

function applyLanguage() {
  const t = I18N[lang];
  document.documentElement.lang = lang;
  document.getElementById("page-title").textContent = t.title;
  document.getElementById("page-subtitle").innerHTML = t.subtitle;
  searchInput.placeholder = t.searchPlaceholder;
  document.getElementById("lbl-block").textContent = t.blockLabel;
  document.getElementById("lbl-state").textContent = t.stateLabel;
  resetAllBtn.textContent = t.reset;
  document.getElementById("spec-lbl-config").textContent = t.specConfig;
  document.getElementById("spec-lbl-group").textContent = t.specGroup;
  document.getElementById("spec-lbl-state").textContent = t.specState;
  document.getElementById("spec-lbl-shells").textContent = t.specShells;
  document.getElementById("footer-note").textContent = t.footerNote;
  langToggle.textContent = lang === "vi" ? "🌐 VI" : "🌐 EN";

  stateBtns.forEach((btn) => {
    btn.textContent = t.states[btn.dataset.state];
  });

  renderCategoryButtons();

  for (const item of elementItems) {
    const displayName = lang === "vi" ? item.el.viName : item.el.name;
    item.nameEl.textContent = displayName;
    item.btn.setAttribute(
      "aria-label",
      `${item.el.num}, ${displayName} (${item.el.sym}), ${t.categories[item.el.cat]}`
    );
  }

  if (currentModalIndex >= 0 && modalEl.classList.contains("open")) {
    populateModal(enriched[currentModalIndex]);
  }
}

function toggleCategory(catKey) {
  activeCategory = activeCategory === catKey ? null : catKey;
  for (const [key, btn] of keyButtons.entries()) {
    btn.setAttribute("aria-pressed", String(key === activeCategory));
  }
  applyFilters();
}

blockBtns.forEach((btn) => {
  btn.addEventListener("click", () => {
    const b = btn.dataset.block;
    activeBlock = activeBlock === b ? null : b;
    blockBtns.forEach((x) => x.setAttribute("aria-pressed", String(x.dataset.block === activeBlock)));
    applyFilters();
  });
});

stateBtns.forEach((btn) => {
  btn.addEventListener("click", () => {
    const s = btn.dataset.state;
    activeState = activeState === s ? null : s;
    stateBtns.forEach((x) => x.setAttribute("aria-pressed", String(x.dataset.state === activeState)));
    applyFilters();
  });
});

function resetAllFilters() {
  activeCategory = null;
  activeBlock = null;
  activeState = null;
  searchQuery = "";
  searchInput.value = "";
  searchClear.classList.remove("visible");
  for (const btn of keyButtons.values()) btn.setAttribute("aria-pressed", "false");
  blockBtns.forEach((x) => x.setAttribute("aria-pressed", "false"));
  stateBtns.forEach((x) => x.setAttribute("aria-pressed", "false"));
  applyFilters();
}
resetAllBtn.addEventListener("click", resetAllFilters);

function applyFilters() {
  const q = searchQuery.trim().toLowerCase();
  let visibleCount = 0;

  for (const item of elementItems) {
    const { el, btn } = item;
    const matchCat = !activeCategory || el.cat === activeCategory;
    const matchBlock = !activeBlock || el.block === activeBlock;
    const matchState = !activeState || el.state === activeState;
    const matchQuery =
      !q ||
      el.name.toLowerCase().includes(q) ||
      el.viName.toLowerCase().includes(q) ||
      el.sym.toLowerCase().includes(q) ||
      String(el.num) === q;

    const visible = matchCat && matchBlock && matchState && matchQuery;
    if (visible) visibleCount++;
    btn.classList.toggle("is-dimmed", !visible);
    btn.classList.toggle("is-search-match", Boolean(q) && visible);
    btn.tabIndex = visible ? 0 : -1;
  }

  const anyFilter = Boolean(activeCategory || activeBlock || activeState || q);
  placeholders.forEach((ph) => {
    const cat = ph.dataset.filter;
    const visible = (!activeCategory || activeCategory === cat) && !activeBlock && !activeState && !q;
    ph.classList.toggle("is-dimmed", !visible);
  });

  matchCountEl.textContent = `${visibleCount} / ${enriched.length}`;
  resetAllBtn.hidden = !anyFilter;
}

function populateModal(el) {
  const t = I18N[lang];
  const displayName = lang === "vi" ? el.viName : el.name;
  modalPos.textContent = `${el.num} / 118`;
  modalCard.className = `modal-card ${el.cat}`;
  modalNumber.textContent = el.num;
  modalBlockBadge.textContent = `${el.block}${t.blockSuffix}`;
  modalSymbol.textContent = el.sym;
  modalName.textContent = displayName;
  modalCategory.textContent = t.categories[el.cat];
  modalMass.textContent = `${t.massPrefix}: ${el.mass}`;

  specConfig.textContent = el.config;
  specGroupPeriod.textContent = `${el.group} / ${el.period}`;
  specState.textContent = t.states[el.state];
  specShells.textContent = el.shells.join(" · ");

  modalModel.innerHTML = "";
  el.shells.forEach((count, idx) => {
    const orbital = document.createElement("div");
    orbital.className = "orbital";
    const insetPct = 5 + idx * 5.2;
    const durationSec = Math.max(4, 38 - idx * 5.5);
    orbital.style.setProperty("--inset", `${insetPct}%`);
    orbital.style.setProperty("--duration", `${durationSec}s`);

    for (let i = 0; i < count; i++) {
      const electron = document.createElement("div");
      electron.className = "electron";
      electron.style.setProperty("--angle", `${(360 / count) * i}deg`);
      orbital.appendChild(electron);
    }
    modalModel.appendChild(orbital);
  });
}

function openModal(index, triggerEl) {
  currentModalIndex = index;
  if (triggerEl) lastFocusedEl = triggerEl;
  populateModal(enriched[index]);
  modalEl.classList.add("open");
  modalClose.focus();
}

function closeModal() {
  if (!modalEl.classList.contains("open")) return;
  modalEl.classList.remove("open");
  currentModalIndex = -1;
  if (lastFocusedEl) {
    lastFocusedEl.focus();
    lastFocusedEl = null;
  }
}

modalPrev.addEventListener("click", () => {
  if (currentModalIndex < 0) return;
  openModal((currentModalIndex - 1 + enriched.length) % enriched.length);
});

modalNext.addEventListener("click", () => {
  if (currentModalIndex < 0) return;
  openModal((currentModalIndex + 1) % enriched.length);
});

modalClose.addEventListener("click", closeModal);
modalEl.addEventListener("click", (e) => {
  if (e.target === modalEl) closeModal();
});

langToggle.addEventListener("click", () => {
  lang = lang === "vi" ? "en" : "vi";
  localStorage.setItem("shylenien-lang", lang);
  applyLanguage();
});

searchInput.addEventListener("input", () => {
  searchQuery = searchInput.value;
  searchClear.classList.toggle("visible", searchQuery.length > 0);
  applyFilters();
});

searchClear.addEventListener("click", () => {
  searchInput.value = "";
  searchQuery = "";
  searchClear.classList.remove("visible");
  applyFilters();
  searchInput.focus();
});

document.addEventListener("keydown", (e) => {
  if (modalEl.classList.contains("open")) {
    if (e.key === "Escape") closeModal();
    else if (e.key === "ArrowLeft") modalPrev.click();
    else if (e.key === "ArrowRight") modalNext.click();
    return;
  }

  if (e.key === "Escape") {
    resetAllFilters();
  } else if (e.key === "/" && document.activeElement !== searchInput) {
    e.preventDefault();
    searchInput.focus();
  }
});

document.getElementById("pt-year").textContent = String(new Date().getFullYear());
applyLanguage();
applyFilters();
