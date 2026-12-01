(() => {
  const canvas = document.getElementById("Canvas");
  if (!canvas) return;

  const ctx = canvas.getContext("2d");
  const COLORS = [
    "#FF5252",
    "#FF4081",
    "#E040FB",
    "#7C4DFF",
    "#536DFE",
    "#448AFF",
    "#40C4FF",
    "#18FFFF",
    "#64FFDA",
    "#69F0AE",
    "#B2FF59",
    "#EEFF41",
    "#FFFF00",
    "#FFD740",
    "#FFAB40",
    "#FF6E40",
  ];

  const MAX_SHELLS = 10;
  const MAX_PARTICLES = 900;
  const AUDIO_POOL_SIZE = 4;

  let cwidth = window.innerWidth;
  let cheight = window.innerHeight;
  let shells = [];
  let particles = [];
  let lastRun = 0;
  let rafId = null;
  let running = false;
  let soundEnabled = false;

  const audioPool = Array.from({ length: AUDIO_POOL_SIZE }, () => {
    const a = new Audio("./assets/audio/bum.mp3");
    a.volume = 0.2;
    a.preload = "auto";
    return a;
  });
  let audioIndex = 0;

  function playBoom() {
    if (!soundEnabled) return;
    const audio = audioPool[audioIndex];
    audioIndex = (audioIndex + 1) % AUDIO_POOL_SIZE;
    try {
      audio.currentTime = 0;
      const promise = audio.play();
      if (promise && typeof promise.catch === "function") {
        promise.catch(() => {});
      }
    } catch {
      // Ignore autoplay errors before user gesture
    }
  }

  function resize() {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    cwidth = window.innerWidth;
    cheight = window.innerHeight;
    canvas.width = Math.floor(cwidth * dpr);
    canvas.height = Math.floor(cheight * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }

  function spawnShell() {
    const fromLeft = Math.random() > 0.5;
    shells.push({
      x: fromLeft ? 1 : 0,
      y: 1,
      xoff: (0.01 + Math.random() * 0.007) * (fromLeft ? 1 : -1),
      yoff: 0.012 + Math.random() * 0.007,
      size: Math.random() * 5 + 1.5,
      color: COLORS[Math.floor(Math.random() * COLORS.length)],
    });
  }

  function spawnParticles(shell) {
    const count = Math.ceil(shell.size * shell.size * Math.PI);
    const originX = shell.x * cwidth;
    const originY = shell.y * cheight;
    const baseSize = Math.sqrt(shell.size);

    for (let i = 0; i < count; i++) {
      if (particles.length >= MAX_PARTICLES) break;
      const angle = Math.random() * Math.PI * 2;
      const speed = Math.random() * 10;
      particles.push({
        x: originX,
        y: originY,
        xoff: speed * Math.cos(angle),
        yoff: speed * Math.sin(angle),
        color: shell.color,
        size: baseSize,
      });
    }
  }

  function frame(now) {
    if (!running) return;

    const dt = lastRun ? Math.min(50, now - lastRun) : 16;
    lastRun = now;

    // Fade previous trails while keeping canvas background transparent
    ctx.save();
    ctx.globalCompositeOperation = "destination-out";
    ctx.fillStyle = "rgba(0, 0, 0, 0.18)";
    ctx.fillRect(0, 0, cwidth, cheight);
    ctx.restore();

    ctx.globalCompositeOperation = "lighter";

    if (shells.length < MAX_SHELLS && Math.random() > 0.955) {
      spawnShell();
    }

    for (let i = shells.length - 1; i >= 0; i--) {
      const shell = shells[i];
      ctx.beginPath();
      ctx.arc(shell.x * cwidth, shell.y * cheight, shell.size, 0, 2 * Math.PI);
      ctx.fillStyle = shell.color;
      ctx.fill();

      shell.x -= shell.xoff;
      shell.y -= shell.yoff;
      shell.xoff -= shell.xoff * dt * 0.001;
      shell.yoff -= (shell.yoff + 0.2) * dt * 0.00005;

      if (shell.yoff < -0.005) {
        spawnParticles(shell);
        playBoom();
        shells.splice(i, 1);
      }
    }

    for (let i = particles.length - 1; i >= 0; i--) {
      const p = particles[i];
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.size, 0, 2 * Math.PI);
      ctx.fillStyle = p.color;
      ctx.fill();

      p.x -= p.xoff;
      p.y -= p.yoff;
      p.xoff -= p.xoff * dt * 0.001;
      p.yoff -= (p.yoff + 5) * dt * 0.0005;
      p.size -= dt * 0.002 * Math.random();

      if (p.y > cheight || p.y < -50 || p.size <= 0) {
        particles.splice(i, 1);
      }
    }

    rafId = requestAnimationFrame(frame);
  }

  function start() {
    if (running) return;
    running = true;
    lastRun = 0;
    spawnShell();
    rafId = requestAnimationFrame(frame);
  }

  function stop() {
    running = false;
    if (rafId !== null) {
      cancelAnimationFrame(rafId);
      rafId = null;
    }
    shells = [];
    particles = [];
    ctx.clearRect(0, 0, cwidth, cheight);
  }

  function toggle() {
    if (running) {
      stop();
    } else {
      start();
    }
    return running;
  }

  function setSoundEnabled(enabled) {
    soundEnabled = Boolean(enabled);
  }

  window.addEventListener("resize", resize);
  document.addEventListener("visibilitychange", () => {
    if (!running) return;
    if (document.hidden) {
      if (rafId !== null) {
        cancelAnimationFrame(rafId);
        rafId = null;
      }
    } else if (rafId === null) {
      lastRun = 0;
      rafId = requestAnimationFrame(frame);
    }
  });

  resize();

  window.Fireworks = {
    start,
    stop,
    toggle,
    isRunning: () => running,
    setSoundEnabled,
  };
})();
