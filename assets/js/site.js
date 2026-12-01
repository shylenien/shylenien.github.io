(() => {
  const THEME_KEY = "shylenien-theme";
  const LANG_KEY = "shylenien-lang";
  const root = document.documentElement;

  const savedTheme = localStorage.getItem(THEME_KEY);
  const initialTheme =
    savedTheme ||
    (window.matchMedia("(prefers-color-scheme: light)").matches ? "light" : "dark");
  root.dataset.theme = initialTheme;

  let currentLang = localStorage.getItem(LANG_KEY) || "vi";
  root.lang = currentLang;

  const DICT = {
    en: {
      "nav.home": "Home",
      "nav.blog": "Blog",
      "nav.projects": "Projects",
      "nav.about": "About",
      "home.title": "Hi, I'm shylenien",
      "home.desc": "Personal blog, technical notes, and small interactive web experiments hosted on GitHub Pages.",
      "home.recent": "Recent Posts",
      "home.viewAll": "View all →",
      "home.projects": "Projects",
      "blog.title": "Blog",
      "blog.desc": "Notes, write-ups, and experiments.",
      "blog.search": "Search posts...",
      "post.back": "← Back to Blog",
      "post.loading": "Loading...",
      "projects.title": "Projects",
      "projects.desc": "Small interactive tools and web experiments.",
      "proj.pt.title": "Periodic Table of Elements",
      "proj.pt.desc": "Interactive periodic table with Bohr orbital animations, electron configs, block/state filters, and VI/EN support.",
      "proj.lny.title": "Lunar New Year Countdown",
      "proj.lny.desc": "Tet countdown with falling sakura petals, interactive fireworks canvas, and celebration music.",
      "proj.ny.title": "New Year Countdown",
      "proj.ny.desc": "New Year countdown with interactive fireworks over Hanoi by night and year progress tracker.",
      "proj.al.title": "Âm Lịch Việt Nam (AmLichVN)",
      "proj.al.desc": "Vietnamese Lunar Calendar with month/year view, solar-lunar converter, holidays, and reminders.",
      "proj.omni.title": "OmniTool (48-in-1)",
      "proj.omni.desc": "All-in-one developer & utility toolkit with 48 browser-based tools built with React and Vite.",
      "proj.2fa.title": "2FA Authenticator",
      "proj.2fa.desc": "Browser-based TOTP two-factor authentication code generator.",
      "proj.coco.title": "CoCo Team (Conan Confession)",
      "proj.coco.desc": "Community portal for Conan Confession Team with submission guidelines and confession rules.",
      "proj.whois.title": "Global WHOIS Lookup",
      "proj.whois.desc": "Look up global domain registration details, DNS records, and IP information.",
      "proj.love.title": "Love Days",
      "proj.love.desc": "Romantic love-day counter with starry night/day canvas, daily quotes, and background music.",
      "404.title": "This page decayed before you arrived",
      "404.desc": "The URL you requested doesn't exist, was moved, or never existed in this universe.",
      "404.home": "← Back to Home",
      "404.blog": "Read Blog",
      "404.projects": "Explore Projects",
      "404.hint": "Tip: click the Nf tile to cycle neon colors.",
      "about.title": "About Me",
      "about.subtitle": "I'm Pham Huy Hung (shylenien) — I enjoy building lightweight web tools, interactive experiments, and sharing technical notes.",
      "about.buildTitle": "What I Build",
      "about.buildDesc": "Practical, fast, zero-bloat web apps: from the Vietnamese Lunar Calendar (AmLichVN) and Periodic Table explorer to festive countdowns.",
      "about.stackTitle": "Approach & Stack",
      "about.stackDesc": "Clean HTML, modern CSS, and vanilla JavaScript — focused on responsiveness, accessibility, and simplicity without heavy dependencies.",
      "about.connectTitle": "Explore & Connect",
      "about.connectDesc": "Check out my repositories on GitHub, read my notes, or try the interactive projects."
    },
    vi: {
      "nav.home": "Trang chủ",
      "nav.blog": "Blog",
      "nav.projects": "Dự án",
      "nav.about": "Giới thiệu",
      "home.title": "Xin chào, mình là shylenien",
      "home.desc": "Blog cá nhân, ghi chú kỹ thuật và các dự án web tương tác nhỏ trên GitHub Pages.",
      "home.recent": "Bài viết mới",
      "home.viewAll": "Xem tất cả →",
      "home.projects": "Dự án",
      "blog.title": "Blog",
      "blog.desc": "Ghi chú, bài viết và các thử nghiệm.",
      "blog.search": "Tìm bài viết...",
      "post.back": "← Quay lại Blog",
      "post.loading": "Đang tải...",
      "projects.title": "Dự án",
      "projects.desc": "Các công cụ tương tác và thử nghiệm web nhỏ.",
      "proj.pt.title": "Bảng Tuần Hoàn Nguyên Tố Hóa Học",
      "proj.pt.desc": "Bảng tuần hoàn tương tác với mô hình quỹ đạo Bohr, cấu hình electron, lọc theo khối/trạng thái và song ngữ VI/EN.",
      "proj.lny.title": "Đếm Ngược Tết Âm Lịch",
      "proj.lny.desc": "Đếm ngược Tết với hoa anh đào rơi, pháo hoa tương tác và nhạc mừng năm mới.",
      "proj.ny.title": "Đếm Ngược Năm Mới",
      "proj.ny.desc": "Đếm ngược giao thừa với pháo hoa trên nền Hà Nội về đêm và thanh tiến độ năm.",
      "proj.al.title": "Âm Lịch Việt Nam (AmLichVN)",
      "proj.al.desc": "Lịch vạn niên xem tháng/năm, đổi ngày Dương ↔ Âm, ngày lễ và nhắc việc cá nhân.",
      "proj.omni.title": "OmniTool (48-in-1)",
      "proj.omni.desc": "Bộ 48 công cụ tiện ích cho lập trình viên chạy trực tiếp trên trình duyệt (React + Vite).",
      "proj.2fa.title": "2FA Authenticator",
      "proj.2fa.desc": "Công cụ tạo mã xác thực 2 lớp (TOTP) trực tiếp trên trình duyệt.",
      "proj.coco.title": "CoCo Team (Conan Confession)",
      "proj.coco.desc": "Trang thông tin của Conan Confession Team với quy định và hướng dẫn gửi confession.",
      "proj.whois.title": "Global WHOIS Lookup",
      "proj.whois.desc": "Công cụ tra cứu thông tin tên miền và địa chỉ IP toàn cầu.",
      "proj.love.title": "Love Days (Đếm Ngày Yêu)",
      "proj.love.desc": "Trang đếm ngày yêu với hiệu ứng trái tim/sao băng, trích dẫn ngẫu nhiên và trình phát nhạc.",
      "404.title": "Trang này đã phân rã trước khi bạn kịp tới",
      "404.desc": "Đường dẫn bạn truy cập không tồn tại, đã được di chuyển hoặc chưa từng xuất hiện.",
      "404.home": "← Về Trang chủ",
      "404.blog": "Đọc Blog",
      "404.projects": "Xem Dự án",
      "404.hint": "Mẹo: bấm vào ô Nf để đổi màu neon.",
      "about.title": "Giới thiệu",
      "about.subtitle": "Mình là Phạm Huy Hùng (shylenien) — thích xây dựng các công cụ web gọn nhẹ, dự án tương tác và chia sẻ ghi chú kỹ thuật.",
      "about.buildTitle": "Sản phẩm & Dự án",
      "about.buildDesc": "Những ứng dụng web thực tế, chạy nhanh và không cồng kềnh: từ Âm Lịch Việt Nam (AmLichVN), Bảng Tuần Hoàn đến các trang đếm ngược.",
      "about.stackTitle": "Phong cách & Công nghệ",
      "about.stackDesc": "HTML sạch, CSS hiện đại và JavaScript thuần — ưu tiên tốc độ, khả năng truy cập và sự đơn giản bền vững.",
      "about.connectTitle": "Khám phá & Kết nối",
      "about.connectDesc": "Xem thêm mã nguồn trên GitHub, đọc bài viết trên Blog hoặc trải nghiệm các dự án tương tác."
    }
  };

  const base = document.body.dataset.base || "./";
  const section = document.body.dataset.section || "";

  function applyTranslations() {
    const t = DICT[currentLang] || DICT.en;
    root.lang = currentLang;
    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const key = el.getAttribute("data-i18n");
      if (t[key]) el.textContent = t[key];
    });
    document.querySelectorAll("[data-i18n-placeholder]").forEach((el) => {
      const key = el.getAttribute("data-i18n-placeholder");
      if (t[key]) el.setAttribute("placeholder", t[key]);
    });
  }

  const headerEl = document.getElementById("site-header");
  if (headerEl) {
    headerEl.className = "site-header";
    headerEl.innerHTML = `
      <div class="container nav-inner">
        <a class="brand" href="${base}index.html">
          <img class="brand-logo" src="${base}assets/img/logo.svg" alt="" width="28" height="28" />
          <span>shylenien</span>
        </a>
        <nav class="nav-links" aria-label="Main navigation">
          <a href="${base}index.html" data-i18n="nav.home" class="${section === "home" ? "active" : ""}">Home</a>
          <a href="${base}blog/index.html" data-i18n="nav.blog" class="${section === "blog" ? "active" : ""}">Blog</a>
          <a href="${base}projects/index.html" data-i18n="nav.projects" class="${section === "projects" ? "active" : ""}">Projects</a>
          <a href="${base}about/index.html" data-i18n="nav.about" class="${section === "about" ? "active" : ""}">About</a>
          <button type="button" id="lang-toggle" class="theme-toggle" aria-label="Switch language"></button>
          <button type="button" id="theme-toggle" class="theme-toggle" aria-label="Toggle light or dark theme"></button>
        </nav>
      </div>
    `;

    const langBtn = document.getElementById("lang-toggle");
    const themeBtn = document.getElementById("theme-toggle");

    const syncButtons = () => {
      const isLight = root.dataset.theme === "light";
      themeBtn.textContent = isLight ? "☀️ Light" : "🌙 Dark";
      themeBtn.setAttribute("aria-pressed", String(isLight));
      langBtn.textContent = currentLang === "vi" ? "🌐 VI" : "🌐 EN";
    };
    syncButtons();

    langBtn.addEventListener("click", () => {
      currentLang = currentLang === "vi" ? "en" : "vi";
      localStorage.setItem(LANG_KEY, currentLang);
      syncButtons();
      applyTranslations();
    });

    themeBtn.addEventListener("click", () => {
      const next = root.dataset.theme === "light" ? "dark" : "light";
      root.dataset.theme = next;
      localStorage.setItem(THEME_KEY, next);
      syncButtons();
    });
  }

  const footerEl = document.getElementById("site-footer");
  if (footerEl) {
    const year = new Date().getFullYear();
    footerEl.className = "site-footer";
    footerEl.innerHTML = `
      <div class="container footer-inner">
        <div class="footer-brand">
          <img src="${base}assets/img/logo.svg" alt="" width="20" height="20" />
          <span>&copy; ${year} <strong>shylenien</strong>. All rights reserved.</span>
        </div>
        <div class="footer-links">
          <a href="${base}blog/index.html" data-i18n="nav.blog">Blog</a>
          <a href="${base}projects/index.html" data-i18n="nav.projects">Projects</a>
          <a href="${base}about/index.html" data-i18n="nav.about">About</a>
          <a href="https://github.com/shylenien" target="_blank" rel="noopener noreferrer">GitHub</a>
          <span class="footer-badge">GitHub Pages</span>
        </div>
      </div>
    `;
  }

  applyTranslations();

  // 404 page interactive tile & path display
  const nfPathEl = document.getElementById("nf-path");
  if (nfPathEl) {
    nfPathEl.textContent = window.location.pathname || "/";
  }
  const nfTile = document.getElementById("nf-tile");
  const nfStage = document.getElementById("atom-stage");
  if (nfTile && nfStage) {
    const palette = ["#759fff", "#3aefb6", "#ec77a3", "#ecbe59", "#4cddf3", "#fd8572", "#c686cc"];
    let colorIdx = 0;
    nfTile.addEventListener("click", () => {
      colorIdx = (colorIdx + 1) % palette.length;
      nfStage.style.setProperty("--tile-color", palette[colorIdx]);
    });
  }
})();
