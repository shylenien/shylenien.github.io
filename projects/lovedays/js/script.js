/**
 * Love Days Counter & Interactive Music Player
 * Minh Khôi & Khánh Linh (Mock Data)
 */

/**
 * ==========================================================
 * BẢNG CẤU HÌNH THÔNG TIN (DỄ DÀNG CHỈNH SỬA BẤT CỨ LÚC NÀO)
 * ==========================================================
 * Sau này nếu bạn muốn đổi thông tin (đổi bạn gái, đổi ngày kỷ niệm,...),
 * bạn CHỈ CẦN sửa các thông tin trong mục CONFIG này là toàn bộ trang
 * web sẽ tự động cập nhật đồng bộ 100%!
 */
const CONFIG = {
  // Thông tin chàng trai
  boy: {
    name: "Nguyễn Minh Khôi",
    birthday: "2000-05-14", // Định dạng: YYYY-MM-DD
    avatar: "assets/img/avatar-boy.svg"
  },

  // Thông tin cô gái (Dễ dàng thay đổi bất cứ khi nào)
  girl: {
    name: "Trần Khánh Linh",
    birthday: "2002-11-20", // Định dạng: YYYY-MM-DD
    avatar: "assets/img/avatar-girl.svg"
  },

  // Ngày bắt đầu kỷ niệm tình yêu
  anniversaryDate: "2024-02-14T20:00:00"
};

// Khởi tạo đối tượng Date từ cấu hình
const ANNIVERSARY_DATE = new Date(CONFIG.anniversaryDate);

// Danh sách bài hát (Đã sửa đúng tên file thực tế trong thư mục music)
const PLAYLIST = [
  {
    title: "Đếm Ngày Xa Em",
    artist: "Only C ft. Lou Hoàng",
    file: "demngayxaem_onlyc.mp3"
  },
  {
    title: "Hơn Cả Yêu",
    artist: "Đức Phúc",
    file: "honcayeu.mp3"
  },
  {
    title: "Vườn Hoa Con Cá",
    artist: "Olew ft. Ngân",
    file: "vuonhoaconca_olew_ngan.mp3"
  }
];

// Danh sách trích dẫn tình yêu ngẫu nhiên
const LOVE_QUOTES = [
  "Gặp được em là điều may mắn và tuyệt vời nhất thanh xuân của anh 💕",
  "Cảm ơn em vì đã đến và làm thế giới của anh thêm phần rực rỡ ✨",
  "Tình yêu không phải là nhìn nhau, mà là cùng nhìn về một hướng 🌸",
  "Mỗi ngày trôi qua, anh lại thấy yêu em nhiều hơn ngày hôm qua 💖",
  "Hành trình này, anh chỉ muốn cùng em đi đến cuối con đường 🌿",
  "Bên em, những điều bình dị nhất cũng hóa thành hạnh phúc ngập tràn 💫",
  "Có em bên cạnh, bão giông ngoài kia cũng hóa dịu dàng 🌈",
  "Anh không hứa sẽ mang cho em cả thế giới, nhưng anh hứa thế giới của anh sẽ trọn vẹn dành cho em ❤",
  "Cảm ơn em vì luôn bao dung, thấu hiểu và sưởi ấm trái tim anh 🧸",
  "Mãi bên nhau em nhé, cô gái đáng yêu của anh 💌"
];

const LOVE_I18N = {
  vi: {
    subtitle: "Mỗi ngày bên em đều là một ngày hạnh phúc 💕",
    daysText: "NGÀY YÊU",
    hours: "Giờ",
    minutes: "Phút",
    seconds: "Giây",
    since: "Bắt đầu từ",
    milestones: "CỘT MỐC TIẾP THEO",
    msAnni: "💍 Kỷ niệm",
    msBday: "🎂 Sinh nhật Em",
    msRound: "💖 Cột mốc ngày",
    daysLeft: "ngày nữa",
    nowPlaying: "Đang phát",
    audioTip: "💡 Chạm bất kỳ đâu trên màn hình để bật nhạc lãng mạn",
    dayMode: "Chế độ Ngày",
    nightMode: "Đêm Lãng Mạn",
    anniLabel: (y) => `Tròn ${y} năm`,
    bdayLabel: (d, m) => `${String(d).padStart(2, "0")} Thg ${String(m).padStart(2, "0")}`,
    roundLabel: (n) => `${n.toLocaleString()} ngày yêu`
  },
  en: {
    subtitle: "Every day with you is a happy day 💕",
    daysText: "DAYS IN LOVE",
    hours: "Hours",
    minutes: "Minutes",
    seconds: "Seconds",
    since: "Together since",
    milestones: "NEXT MILESTONES",
    msAnni: "💍 Anniversary",
    msBday: "🎂 Her Birthday",
    msRound: "💖 Day Milestone",
    daysLeft: "days left",
    nowPlaying: "Now playing",
    audioTip: "💡 Tap anywhere on the screen to play romantic music",
    dayMode: "Day Mode",
    nightMode: "Romantic Night",
    anniLabel: (y) => `${y} Year${y > 1 ? "s" : ""}`,
    bdayLabel: (d, m) => `${["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"][m - 1]} ${String(d).padStart(2, "0")}`,
    roundLabel: (n) => `${n.toLocaleString()} days`
  }
};

const LOVE_QUOTES_EN = [
  "Meeting you is the luckiest and most wonderful part of my youth 💕",
  "Thank you for coming into my life and making my world shine brighter ✨",
  "Love is not just looking at each other, it's looking together in the same direction 🌸",
  "With every passing day, I find myself loving you even more than yesterday 💖",
  "On this journey, I only want to walk with you all the way to the end 🌿",
  "With you, even the simplest moments turn into overflowing happiness 💫",
  "With you by my side, even the storms outside feel gentle 🌈",
  "I can't promise to give you the whole world, but I promise my whole world is yours ❤",
  "Thank you for always understanding, forgiving, and warming my heart 🧸",
  "Stay with me forever, my lovely girl 💌"
];

let currentLang = localStorage.getItem("shylenien-lang") || "vi";

function getActiveQuotes() {
  return currentLang === "en" ? LOVE_QUOTES_EN : LOVE_QUOTES;
}

function applyLoveLanguage() {
  const t = LOVE_I18N[currentLang] || LOVE_I18N.vi;
  document.documentElement.lang = currentLang;
  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const k = el.getAttribute("data-i18n");
    if (t[k]) el.textContent = t[k];
  });
  const langBtn = document.getElementById("lang-toggle");
  if (langBtn) langBtn.textContent = currentLang === "vi" ? "🌐 VI" : "🌐 EN";

  const themeText = document.getElementById("theme-text");
  if (themeText) {
    const isNight = document.body.classList.contains("night-mode");
    themeText.textContent = isNight ? t.dayMode : t.nightMode;
  }
  initMilestones();
}

document.addEventListener("DOMContentLoaded", () => {
  initCoupleInfo();
  initThemeToggle();
  initLanguageToggle();
  initClock();
  initQuotes();
  initMilestones();
  initMusicPlayer();
  initHeartCanvas();
  initInteractiveHeart();
  initCopyrightYear();
  applyLoveLanguage();
});

function initLanguageToggle() {
  const langBtn = document.getElementById("lang-toggle");
  if (!langBtn) return;
  langBtn.addEventListener("click", () => {
    currentLang = currentLang === "vi" ? "en" : "vi";
    localStorage.setItem("shylenien-lang", currentLang);
    applyLoveLanguage();
    const quoteText = document.getElementById("quote-text");
    const quotes = getActiveQuotes();
    if (quoteText && quotes.length) {
      const idx = Number(quoteText.dataset.quoteIdx || 0) % quotes.length;
      quoteText.textContent = quotes[idx];
    }
  });
}

/* ==========================================================
   1. CHẾ ĐỘ ĐÊM LÃNG MẠN (NIGHT STARRY MODE)
   ========================================================== */
function initThemeToggle() {
  const themeToggleBtn = document.getElementById("theme-toggle");
  const themeText = document.getElementById("theme-text");
  if (!themeToggleBtn) return;

  // Lấy theme đã lưu hoặc mặc định theo thời gian thực tế (nếu sau 18h tối tự bật đêm)
  const savedTheme = localStorage.getItem("love_theme");
  const currentHour = new Date().getHours();
  const isNightDefault = currentHour >= 18 || currentHour < 6;

  if (savedTheme === "night" || (!savedTheme && isNightDefault)) {
    document.body.classList.add("night-mode");
    if (themeText) themeText.textContent = (LOVE_I18N[currentLang] || LOVE_I18N.vi).dayMode;
  } else {
    document.body.classList.remove("night-mode");
    if (themeText) themeText.textContent = (LOVE_I18N[currentLang] || LOVE_I18N.vi).nightMode;
  }

  themeToggleBtn.addEventListener("click", () => {
    const isNight = document.body.classList.toggle("night-mode");
    const t = LOVE_I18N[currentLang] || LOVE_I18N.vi;
    if (themeText) {
      themeText.textContent = isNight ? t.dayMode : t.nightMode;
    }
    localStorage.setItem("love_theme", isNight ? "night" : "day");
  });
}

/* ==========================================================
   2. ĐỒNG HỒ ĐẾM NGÀY & GIỜ (COUNT UP CLOCK)
   ========================================================== */
function initClock() {
  const daysEl = document.getElementById("days-count");
  const hoursEl = document.getElementById("hours-count");
  const minutesEl = document.getElementById("minutes-count");
  const secondsEl = document.getElementById("seconds-count");
  const anniDateEl = document.getElementById("anniversary-date");

  if (anniDateEl) {
    const d = String(ANNIVERSARY_DATE.getDate()).padStart(2, "0");
    const m = String(ANNIVERSARY_DATE.getMonth() + 1).padStart(2, "0");
    const y = ANNIVERSARY_DATE.getFullYear();
    anniDateEl.textContent = `${d}-${m}-${y}`;
  }

  function updateCounter() {
    const now = new Date();
    const diff = Math.max(0, now - ANNIVERSARY_DATE);

    const totalSeconds = Math.floor(diff / 1000);
    const days = Math.floor(totalSeconds / 86400);
    const hours = Math.floor((totalSeconds % 86400) / 3600);
    const minutes = Math.floor((totalSeconds % 3600) / 60);
    const seconds = totalSeconds % 60;

    if (daysEl) daysEl.textContent = days.toLocaleString();
    if (hoursEl) hoursEl.textContent = String(hours).padStart(2, "0");
    if (minutesEl) minutesEl.textContent = String(minutes).padStart(2, "0");
    if (secondsEl) secondsEl.textContent = String(seconds).padStart(2, "0");
  }

  updateCounter();
  setInterval(updateCounter, 1000);
}

/* ==========================================================
   3. TRÌNH PHÁT NHẠC (PROGRESS BAR & AUDIO VISUALIZER)
   ========================================================== */
function initMusicPlayer() {
  const audio = document.getElementById("bg-audio");
  const songTitleEl = document.getElementById("song-title");
  const discWrapper = document.getElementById("music-disc");
  const btnToggle = document.getElementById("btn-toggle");
  const btnNext = document.getElementById("btn-next");
  const iconPlay = document.getElementById("icon-play");
  const iconPause = document.getElementById("icon-pause");
  const audioTip = document.getElementById("audio-tip");
  const visualizer = document.getElementById("audio-visualizer");

  // Progress elements
  const progressContainer = document.getElementById("progress-bar-container");
  const progressFill = document.getElementById("progress-fill");
  const progressThumb = document.getElementById("progress-thumb");
  const currentTimeEl = document.getElementById("current-time");
  const durationTimeEl = document.getElementById("duration-time");

  if (!audio || !PLAYLIST.length) return;

  let currentIndex = Math.floor(Math.random() * PLAYLIST.length);
  let isPlaying = false;
  let isSeeking = false;

  function formatTime(seconds) {
    if (isNaN(seconds) || seconds < 0) return "00:00";
    const mins = Math.floor(seconds / 60);
    const secs = Math.floor(seconds % 60);
    return `${String(mins).padStart(2, "0")}:${String(secs).padStart(2, "0")}`;
  }

  function loadTrack(index) {
    const track = PLAYLIST[index];
    audio.src = `assets/audio/${track.file}`;
    if (songTitleEl) {
      songTitleEl.textContent = `${track.title} - ${track.artist}`;
    }
    if (progressFill) progressFill.style.width = "0%";
    if (progressThumb) progressThumb.style.left = "0%";
    if (currentTimeEl) currentTimeEl.textContent = "00:00";
    if (durationTimeEl) durationTimeEl.textContent = "00:00";
  }

  function playAudio() {
    audio.play().then(() => {
      isPlaying = true;
      updateUI();
      if (audioTip) audioTip.classList.add("fade-out");
    }).catch(() => {
      isPlaying = false;
      updateUI();
    });
  }

  function pauseAudio() {
    audio.pause();
    isPlaying = false;
    updateUI();
  }

  function togglePlay() {
    if (isPlaying) {
      pauseAudio();
    } else {
      playAudio();
    }
  }

  function nextTrack() {
    currentIndex = (currentIndex + 1) % PLAYLIST.length;
    loadTrack(currentIndex);
    playAudio();
  }

  function updateUI() {
    if (isPlaying) {
      iconPlay?.classList.add("hidden");
      iconPause?.classList.remove("hidden");
      discWrapper?.classList.add("disc-playing");
      visualizer?.classList.add("playing");
    } else {
      iconPlay?.classList.remove("hidden");
      iconPause?.classList.add("hidden");
      discWrapper?.classList.remove("disc-playing");
      visualizer?.classList.remove("playing");
    }
  }

  // Cập nhật tiến trình phát nhạc
  audio.addEventListener("timeupdate", () => {
    if (isSeeking || isNaN(audio.duration)) return;
    const current = audio.currentTime;
    const duration = audio.duration;
    const percent = (current / duration) * 100;

    if (progressFill) progressFill.style.width = `${percent}%`;
    if (progressThumb) progressThumb.style.left = `${percent}%`;
    if (currentTimeEl) currentTimeEl.textContent = formatTime(current);
  });

  audio.addEventListener("loadedmetadata", () => {
    if (durationTimeEl) {
      durationTimeEl.textContent = formatTime(audio.duration);
    }
  });

  audio.addEventListener("ended", nextTrack);

  // Xử lý tua nhạc khi click hoặc kéo trên progress bar
  function handleSeek(e) {
    if (!progressContainer || !audio.duration) return;
    const rect = progressContainer.getBoundingClientRect();
    const clickX = Math.max(0, Math.min(e.clientX - rect.left, rect.width));
    const percent = clickX / rect.width;
    
    if (progressFill) progressFill.style.width = `${percent * 100}%`;
    if (progressThumb) progressThumb.style.left = `${percent * 100}%`;
    if (currentTimeEl) currentTimeEl.textContent = formatTime(percent * audio.duration);

    audio.currentTime = percent * audio.duration;
  }

  progressContainer?.addEventListener("click", handleSeek);

  progressContainer?.addEventListener("mousedown", (e) => {
    isSeeking = true;
    handleSeek(e);

    const onMouseMove = (moveEvent) => {
      if (isSeeking) handleSeek(moveEvent);
    };

    const onMouseUp = () => {
      isSeeking = false;
      document.removeEventListener("mousemove", onMouseMove);
      document.removeEventListener("mouseup", onMouseUp);
    };

    document.addEventListener("mousemove", onMouseMove);
    document.addEventListener("mouseup", onMouseUp);
  });

  // Touch support cho mobile
  progressContainer?.addEventListener("touchstart", (e) => {
    if (!e.touches.length) return;
    isSeeking = true;
    handleSeek(e.touches[0]);
  }, { passive: true });

  progressContainer?.addEventListener("touchmove", (e) => {
    if (!isSeeking || !e.touches.length) return;
    handleSeek(e.touches[0]);
  }, { passive: true });

  progressContainer?.addEventListener("touchend", () => {
    isSeeking = false;
  });

  // Gán sự kiện cho các nút điều khiển
  btnToggle?.addEventListener("click", togglePlay);
  discWrapper?.addEventListener("click", togglePlay);
  btnNext?.addEventListener("click", nextTrack);

  // Khởi tạo bài hát ban đầu
  loadTrack(currentIndex);
  playAudio();

  // Tự động bật nhạc khi chạm lần đầu vào bất kỳ vị trí nào
  const unlockAudio = () => {
    if (!isPlaying) {
      playAudio();
    }
    document.removeEventListener("click", unlockAudio);
    document.removeEventListener("touchstart", unlockAudio);
  };

  document.addEventListener("click", unlockAudio, { once: true });
  document.addEventListener("touchstart", unlockAudio, { once: true });
}

/* ==========================================================
   4. CANVAS TRÁI TIM BAY & BẦU TRỜI ĐÊM ĐẦY SAO LẤP LÁNH
   ========================================================== */
function initHeartCanvas() {
  const canvas = document.getElementById("heart-canvas");
  if (!canvas) return;

  const ctx = canvas.getContext("2d");
  let width = (canvas.width = window.innerWidth);
  let height = (canvas.height = window.innerHeight);

  window.addEventListener("resize", () => {
    width = canvas.width = window.innerWidth;
    height = canvas.height = window.innerHeight;
  });

  // --- Quản lý hạt trái tim ---
  const hearts = [];
  const MAX_HEARTS = 26;

  class Heart {
    constructor() {
      this.reset(true);
    }

    reset(initial = false) {
      this.x = Math.random() * width;
      this.y = initial ? Math.random() * height : height + 20;
      this.size = Math.random() * 12 + 10;
      this.speedY = Math.random() * 0.8 + 0.4;
      this.speedX = (Math.random() - 0.5) * 0.5;
      this.opacity = Math.random() * 0.5 + 0.25;
      this.swing = Math.random() * 0.04;
      this.swingOffset = Math.random() * Math.PI * 2;
    }

    update() {
      this.y -= this.speedY;
      this.swingOffset += this.swing;
      this.x += Math.sin(this.swingOffset) * 0.8 + this.speedX;

      if (this.y < -30 || this.x < -30 || this.x > width + 30) {
        this.reset();
      }
    }

    draw(isNight) {
      ctx.save();
      ctx.globalAlpha = this.opacity;
      // Ở chế độ đêm: trái tim dạ quang phát sáng lung linh
      if (isNight) {
        ctx.fillStyle = Math.random() > 0.4 ? "#ff65a3" : "#c084fc";
        ctx.shadowColor = "#ff2a6d";
        ctx.shadowBlur = 10;
      } else {
        ctx.fillStyle = Math.random() > 0.4 ? "#ff69b4" : "#ec407a";
      }

      ctx.translate(this.x, this.y);
      const s = this.size / 15;
      ctx.beginPath();
      ctx.moveTo(0, 0);
      ctx.bezierCurveTo(-s * 5, -s * 5, -s * 10, s * 2, 0, s * 10);
      ctx.bezierCurveTo(s * 10, s * 2, s * 5, -s * 5, 0, 0);
      ctx.closePath();
      ctx.fill();
      ctx.restore();
    }
  }

  for (let i = 0; i < MAX_HEARTS; i++) {
    hearts.push(new Heart());
  }

  // --- Quản lý vì sao ban đêm (Twinkling Stars) ---
  const stars = [];
  const MAX_STARS = 45;

  class Star {
    constructor() {
      this.x = Math.random() * width;
      this.y = Math.random() * height;
      this.size = Math.random() * 2 + 0.8;
      this.alpha = Math.random();
      this.speed = Math.random() * 0.02 + 0.01;
    }

    update() {
      this.alpha += this.speed;
      if (this.alpha > 1 || this.alpha < 0.1) {
        this.speed = -this.speed;
      }
    }

    draw() {
      ctx.save();
      ctx.globalAlpha = Math.abs(this.alpha);
      ctx.fillStyle = "#ffffff";
      ctx.shadowColor = "#e0e7ff";
      ctx.shadowBlur = 6;
      ctx.beginPath();
      ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }
  }

  for (let i = 0; i < MAX_STARS; i++) {
    stars.push(new Star());
  }

  // --- Quản lý sao băng lãng mạn (Shooting Star) ---
  class ShootingStar {
    constructor() {
      this.reset();
    }

    reset() {
      this.x = Math.random() * width * 0.8;
      this.y = Math.random() * height * 0.3;
      this.length = Math.random() * 80 + 50;
      this.speed = Math.random() * 6 + 6;
      this.active = false;
      this.cooldown = Math.random() * 300 + 200; // Khoảng thời gian giữa các lần xuất hiện
    }

    update() {
      if (!this.active) {
        this.cooldown--;
        if (this.cooldown <= 0) {
          this.active = true;
          this.x = Math.random() * width * 0.7;
          this.y = Math.random() * height * 0.3;
        }
        return;
      }

      this.x += this.speed;
      this.y += this.speed * 0.6;

      if (this.x > width + 100 || this.y > height + 100) {
        this.reset();
      }
    }

    draw() {
      if (!this.active) return;
      ctx.save();
      ctx.strokeStyle = "rgba(255, 255, 255, 0.85)";
      ctx.lineWidth = 1.8;
      ctx.shadowColor = "#ff7597";
      ctx.shadowBlur = 12;

      ctx.beginPath();
      ctx.moveTo(this.x, this.y);
      ctx.lineTo(this.x - this.length, this.y - this.length * 0.6);
      ctx.stroke();
      ctx.restore();
    }
  }

  const shootingStar = new ShootingStar();
  let animationFrameId;

  function animate() {
    ctx.clearRect(0, 0, width, height);
    const isNight = document.body.classList.contains("night-mode");

    // Nếu ở chế độ đêm: vẽ sao lấp lánh và sao băng
    if (isNight) {
      for (let i = 0; i < stars.length; i++) {
        stars[i].update();
        stars[i].draw();
      }
      shootingStar.update();
      shootingStar.draw();
    }

    // Vẽ các trái tim bay
    for (let i = 0; i < hearts.length; i++) {
      hearts[i].update();
      hearts[i].draw(isNight);
    }

    animationFrameId = requestAnimationFrame(animate);
  }

  document.addEventListener("visibilitychange", () => {
    if (document.hidden) {
      cancelAnimationFrame(animationFrameId);
    } else {
      animate();
    }
  });

  animate();
}

/* ==========================================================
   5. HIỆU ỨNG TƯƠNG TÁC KHI NHẤP VÀO TRÁI TIM
   ========================================================== */
function initInteractiveHeart() {
  const heartCenter = document.getElementById("heart-center");
  if (!heartCenter) return;

  heartCenter.addEventListener("click", (e) => {
    createHeartBurst(e.clientX, e.clientY);
  });
}

function createHeartBurst(x, y) {
  const count = 12;
  for (let i = 0; i < count; i++) {
    const el = document.createElement("div");
    el.className = "mini-heart-burst";
    el.textContent = Math.random() > 0.5 ? "💖" : "✨";
    el.style.left = `${x}px`;
    el.style.top = `${y}px`;
    el.style.position = "fixed";
    el.style.pointerEvents = "none";
    el.style.fontSize = `${Math.random() * 14 + 14}px`;
    el.style.zIndex = "9999";
    el.style.transition = "all 0.85s cubic-bezier(0.25, 1, 0.5, 1)";

    document.body.appendChild(el);

    const angle = Math.random() * Math.PI * 2;
    const distance = Math.random() * 85 + 45;
    const targetX = x + Math.cos(angle) * distance;
    const targetY = y + Math.sin(angle) * distance - 35;

    requestAnimationFrame(() => {
      el.style.transform = `translate(${targetX - x}px, ${targetY - y}px) scale(0)`;
      el.style.opacity = "0";
    });

    setTimeout(() => {
      el.remove();
    }, 900);
  }
}

/* ==========================================================
   6. CẬP NHẬT NĂM BẢN QUYỀN TỰ ĐỘNG (2026 - NĂM HIỆN TẠI)
   ========================================================== */
function initCopyrightYear() {
  const yearEl = document.getElementById("copyright-year");
  if (!yearEl) return;
  const currentYear = new Date().getFullYear();
  yearEl.textContent = currentYear > 2026 ? `2026 - ${currentYear}` : "2026";
}

/* ==========================================================
   7. TRÍCH DẪN TÌNH YÊU NGẪU NHIÊN (SWEET LOVE QUOTES)
   ========================================================== */
function initQuotes() {
  const quoteCard = document.getElementById("quote-card");
  const quoteText = document.getElementById("quote-text");
  const btnNextQuote = document.getElementById("btn-next-quote");

  if (!quoteText || !LOVE_QUOTES.length) return;

  let currentQuoteIndex = Math.floor(Math.random() * LOVE_QUOTES.length);
  quoteText.dataset.quoteIdx = String(currentQuoteIndex);
  quoteText.textContent = getActiveQuotes()[currentQuoteIndex];

  let quoteInterval = null;

  function showNextQuote() {
    const quotes = getActiveQuotes();
    let nextIndex;
    do {
      nextIndex = Math.floor(Math.random() * quotes.length);
    } while (nextIndex === currentQuoteIndex && quotes.length > 1);

    currentQuoteIndex = nextIndex;
    quoteText.dataset.quoteIdx = String(currentQuoteIndex);

    // Hiệu ứng fade-out rồi đổi chữ và fade-in
    quoteText.classList.add("quote-fade");
    if (btnNextQuote) btnNextQuote.classList.add("spin");

    setTimeout(() => {
      quoteText.textContent = getActiveQuotes()[currentQuoteIndex];
      quoteText.classList.remove("quote-fade");
    }, 320);

    setTimeout(() => {
      if (btnNextQuote) btnNextQuote.classList.remove("spin");
    }, 450);

    resetQuoteTimer();
  }

  function resetQuoteTimer() {
    if (quoteInterval) clearInterval(quoteInterval);
    quoteInterval = setInterval(showNextQuote, 7000); // Tự đổi sau mỗi 7 giây
  }

  // Bấm vào nút xoay hoặc nhấp vào bất kỳ đâu trên quote-card đều đổi câu mới
  btnNextQuote?.addEventListener("click", (e) => {
    e.stopPropagation();
    showNextQuote();
  });

  quoteCard?.addEventListener("click", () => {
    showNextQuote();
  });

  resetQuoteTimer();
}

/* ==========================================================
   8. ĐỒNG BỘ THÔNG TIN TỪ BẢNG CẤU HÌNH (CONFIG)
   ========================================================== */
function initCoupleInfo() {
  function formatBirthday(dateStr) {
    if (!dateStr) return "";
    const parts = dateStr.split("-");
    if (parts.length === 3) {
      return `${parts[2]}.${parts[1]}.${parts[0]}`;
    }
    return dateStr;
  }

  // Chàng trai
  const boyNameEl = document.getElementById("boy-name");
  const boyBornEl = document.getElementById("boy-born");
  const boyAvatarEl = document.getElementById("boy-avatar");

  if (boyNameEl && CONFIG.boy?.name) boyNameEl.textContent = CONFIG.boy.name;
  if (boyBornEl && CONFIG.boy?.birthday) boyBornEl.textContent = formatBirthday(CONFIG.boy.birthday);
  if (boyAvatarEl && CONFIG.boy?.avatar) {
    boyAvatarEl.src = CONFIG.boy.avatar;
    boyAvatarEl.alt = CONFIG.boy.name;
  }

  // Cô gái
  const girlNameEl = document.getElementById("girl-name");
  const girlBornEl = document.getElementById("girl-born");
  const girlAvatarEl = document.getElementById("girl-avatar");

  if (girlNameEl && CONFIG.girl?.name) girlNameEl.textContent = CONFIG.girl.name;
  if (girlBornEl && CONFIG.girl?.birthday) girlBornEl.textContent = formatBirthday(CONFIG.girl.birthday);
  if (girlAvatarEl && CONFIG.girl?.avatar) {
    girlAvatarEl.src = CONFIG.girl.avatar;
    girlAvatarEl.alt = CONFIG.girl.name;
  }
}

/* ==========================================================
   9. BỘ ĐẾM CỘT MỐC TIẾP THEO (MILESTONE COUNTDOWN)
   ========================================================== */
function initMilestones() {
  const msAnniName = document.getElementById("ms-anni-name");
  const msAnniDays = document.getElementById("ms-anni-days");
  const msBdayName = document.getElementById("ms-bday-name");
  const msBdayDays = document.getElementById("ms-bday-days");
  const msRoundName = document.getElementById("ms-round-name");
  const msRoundDays = document.getElementById("ms-round-days");

  const now = new Date();
  const anniDate = new Date(CONFIG.anniversaryDate);

  // 1. Cột mốc Kỷ niệm tròn năm tiếp theo
  if (msAnniName && msAnniDays) {
    const aMonth = anniDate.getMonth();
    const aDay = anniDate.getDate();

    let targetAnniYear = now.getFullYear();
    const thisYearAnniEnd = new Date(targetAnniYear, aMonth, aDay, 23, 59, 59);

    if (now > thisYearAnniEnd) {
      targetAnniYear += 1;
    }

    const targetAnni = new Date(targetAnniYear, aMonth, aDay, 0, 0, 0);
    const yearsCount = targetAnniYear - anniDate.getFullYear();
    const daysLeftAnni = Math.max(0, Math.ceil((targetAnni - now) / 86400000));

    const t = LOVE_I18N[currentLang] || LOVE_I18N.vi;
    msAnniName.textContent = t.anniLabel(yearsCount);
    msAnniDays.textContent = daysLeftAnni;
  }

  // 2. Cột mốc Sinh nhật bạn gái tiếp theo
  if (msBdayName && msBdayDays && CONFIG.girl?.birthday) {
    const bParts = CONFIG.girl.birthday.split("-").map(Number);
    const gMonth = bParts[1] - 1; // 0-indexed
    const gDay = bParts[2];

    let targetBdayYear = now.getFullYear();
    const thisYearBdayEnd = new Date(targetBdayYear, gMonth, gDay, 23, 59, 59);

    if (now > thisYearBdayEnd) {
      targetBdayYear += 1;
    }

    const targetBday = new Date(targetBdayYear, gMonth, gDay, 0, 0, 0);
    const daysLeftBday = Math.max(0, Math.ceil((targetBday - now) / 86400000));

    const t = LOVE_I18N[currentLang] || LOVE_I18N.vi;
    msBdayName.textContent = t.bdayLabel(gDay, gMonth + 1);
    msBdayDays.textContent = daysLeftBday;
  }

  // 3. Cột mốc Ngày yêu tròn trăm / nghìn tiếp theo
  if (msRoundName && msRoundDays) {
    const currentTotalDays = Math.floor(Math.max(0, now - anniDate) / 86400000);
    const standardMilestones = [
      100, 200, 300, 365, 500, 700, 999, 1000, 1200, 1314, 1500, 1800, 2000, 2500, 3000, 4000, 5000
    ];

    let nextRound = standardMilestones.find((m) => m > currentTotalDays);
    if (!nextRound) {
      nextRound = Math.ceil((currentTotalDays + 1) / 500) * 500;
    }

    const daysLeftRound = Math.max(0, nextRound - currentTotalDays);
    const t = LOVE_I18N[currentLang] || LOVE_I18N.vi;
    msRoundName.textContent = t.roundLabel(nextRound);
    msRoundDays.textContent = daysLeftRound;
  }
}
