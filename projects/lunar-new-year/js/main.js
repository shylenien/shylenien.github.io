(() => {
  // Exact Vietnamese Lunar New Year dates (GMT+7) from 2027 to 2037
  const LUNAR_NEW_YEARS = [
    { year: 2027, date: "2027-02-06T00:00:00+07:00", canChi: "Đinh Mùi", zodiac: "Fire Goat" },
    { year: 2028, date: "2028-01-26T00:00:00+07:00", canChi: "Mậu Thân", zodiac: "Earth Monkey" },
    { year: 2029, date: "2029-02-13T00:00:00+07:00", canChi: "Kỷ Dậu", zodiac: "Earth Rooster" },
    { year: 2030, date: "2030-02-03T00:00:00+07:00", canChi: "Canh Tuất", zodiac: "Metal Dog" },
    { year: 2031, date: "2031-01-23T00:00:00+07:00", canChi: "Tân Hợi", zodiac: "Metal Pig" },
    { year: 2032, date: "2032-02-11T00:00:00+07:00", canChi: "Nhâm Tý", zodiac: "Water Rat" },
    { year: 2033, date: "2033-01-31T00:00:00+07:00", canChi: "Quý Sửu", zodiac: "Water Ox" },
    { year: 2034, date: "2034-02-19T00:00:00+07:00", canChi: "Giáp Dần", zodiac: "Wood Tiger" },
    { year: 2035, date: "2035-02-08T00:00:00+07:00", canChi: "Ất Mão", zodiac: "Wood Rabbit" },
    { year: 2036, date: "2036-01-28T00:00:00+07:00", canChi: "Bính Thìn", zodiac: "Fire Dragon" },
    { year: 2037, date: "2037-02-15T00:00:00+07:00", canChi: "Đinh Tỵ", zodiac: "Fire Snake" },
  ];

  const dayBox = document.getElementById("day-box");
  const hrBox = document.getElementById("hr-box");
  const minBox = document.getElementById("min-box");
  const secBox = document.getElementById("sec-box");
  const tetYearEl = document.getElementById("tet-year");
  const tetZodiacEl = document.getElementById("tet-zodiac");
  const countdownGrid = document.getElementById("countdown-grid");
  const celebrationMsg = document.getElementById("celebration-msg");
  const celebrationSub = document.getElementById("celebration-sub");

  const btnSound = document.getElementById("btn-sound");
  const soundIcon = document.getElementById("sound-icon");
  const btnSakura = document.getElementById("btn-sakura");
  const btnFireworks = document.getElementById("btn-fireworks");

  const ONE_MIN = 60 * 1000;
  const ONE_HR = 60 * ONE_MIN;
  const ONE_DAY = 24 * ONE_HR;

  const countdownAudio = new Audio("./assets/audio/countdownsound.mp3");
  countdownAudio.preload = "auto";
  const newYearAudio = new Audio("./assets/audio/happy_new_year.mp3");
  newYearAudio.preload = "auto";
  newYearAudio.loop = true;

  let soundEnabled = false;
  let sakuraEnabled = true;
  let countdownSoundPlayed = false;
  let celebrated = false;
  let timerId = null;

  function padZero(num) {
    return num < 10 ? `0${num}` : String(num);
  }

  function getTargetTet(nowMs) {
    for (const entry of LUNAR_NEW_YEARS) {
      const targetMs = new Date(entry.date).getTime();
      if (targetMs > nowMs) {
        return { ...entry, targetMs };
      }
    }
    const last = LUNAR_NEW_YEARS[LUNAR_NEW_YEARS.length - 1];
    return { ...last, targetMs: new Date(last.date).getTime() };
  }

  function tryPlay(audio) {
    if (!soundEnabled) return;
    try {
      const p = audio.play();
      if (p && typeof p.catch === "function") {
        p.catch(() => {});
      }
    } catch {
      // Ignore autoplay restriction
    }
  }

  // Initialize Sakura with balanced delay for smooth performance
  const sakura = new Sakura("body", {
    colors: [
      {
        gradientColorStart: "rgba(255, 183, 197, 0.9)",
        gradientColorEnd: "rgba(255, 197, 208, 0.9)",
        gradientColorDegree: 120,
      },
      {
        gradientColorStart: "rgba(255, 189, 189, 0.9)",
        gradientColorEnd: "rgba(227, 170, 181, 0.9)",
        gradientColorDegree: 120,
      },
      {
        gradientColorStart: "rgba(212, 152, 163, 0.9)",
        gradientColorEnd: "rgba(242, 185, 196, 0.9)",
        gradientColorDegree: 120,
      },
    ],
    delay: 220,
    minSize: 9,
    maxSize: 16,
  });

  const targetTet = getTargetTet(Date.now());
  document.title = `Countdown To TET ${targetTet.year} (${targetTet.canChi})`;
  if (tetYearEl) tetYearEl.textContent = `TET ${targetTet.year}`;
  if (tetZodiacEl) {
    tetZodiacEl.textContent = `${targetTet.canChi} • Year of the ${targetTet.zodiac}`;
  }

  function triggerCelebration() {
    if (celebrated) return;
    celebrated = true;

    if (timerId !== null) {
      clearInterval(timerId);
      timerId = null;
    }

    countdownGrid.classList.add("hidden");
    celebrationMsg.classList.remove("hidden");
    if (celebrationSub) {
      celebrationSub.textContent = `Welcome ${targetTet.year} (${targetTet.canChi}) — Wishing you prosperity, health, and happiness!`;
    }

    if (window.Fireworks) {
      window.Fireworks.start();
      updateFireworksButton(true);
    }
    tryPlay(newYearAudio);
  }

  function updateCountdown() {
    const remainingTime = targetTet.targetMs - Date.now();

    if (remainingTime <= 0) {
      triggerCelebration();
      return;
    }

    if (remainingTime <= 10500 && !countdownSoundPlayed) {
      countdownSoundPlayed = true;
      tryPlay(countdownAudio);
    }

    const daysLeft = Math.floor(remainingTime / ONE_DAY);
    const hrsLeft = Math.floor((remainingTime % ONE_DAY) / ONE_HR);
    const minsLeft = Math.floor((remainingTime % ONE_HR) / ONE_MIN);
    const secsLeft = Math.floor((remainingTime % ONE_MIN) / 1000);

    dayBox.textContent = padZero(daysLeft);
    hrBox.textContent = padZero(hrsLeft);
    minBox.textContent = padZero(minsLeft);
    secBox.textContent = padZero(secsLeft);
  }

  function updateSoundButton() {
    btnSound.classList.toggle("active", soundEnabled);
    btnSound.setAttribute("aria-pressed", String(soundEnabled));
    soundIcon.textContent = soundEnabled ? "🔊" : "🔇";
    btnSound.querySelector(".ctrl-label").textContent = soundEnabled
      ? "Sound On"
      : "Sound Off";
  }

  function updateFireworksButton(active) {
    btnFireworks.classList.toggle("active", active);
    btnFireworks.setAttribute("aria-pressed", String(active));
  }

  btnSound.addEventListener("click", () => {
    soundEnabled = !soundEnabled;
    updateSoundButton();
    if (window.Fireworks) {
      window.Fireworks.setSoundEnabled(soundEnabled);
    }
    if (soundEnabled) {
      tryPlay(newYearAudio);
    } else {
      countdownAudio.pause();
      newYearAudio.pause();
    }
  });

  btnSakura.addEventListener("click", () => {
    sakuraEnabled = !sakuraEnabled;
    if (sakuraEnabled) {
      sakura.start();
    } else {
      sakura.stop(true);
    }
    btnSakura.classList.toggle("active", sakuraEnabled);
    btnSakura.setAttribute("aria-pressed", String(sakuraEnabled));
  });

  btnFireworks.addEventListener("click", () => {
    if (!window.Fireworks) return;
    const isRunning = window.Fireworks.toggle();
    updateFireworksButton(isRunning);
  });

  updateCountdown();
  timerId = setInterval(updateCountdown, 1000);
})();
