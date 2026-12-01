/*!
 * Sakura.js 1.2.0 (Optimized)
 * Vanilla JS version of jQuery-Sakura: Make it rain sakura petals.
 * Original by Jeroen Hammann (MIT License)
 */
"use strict";

class Sakura {
  constructor(selector, options = {}) {
    if (!selector) {
      throw new Error("No selector present. Define an element.");
    }

    this.el = document.querySelector(selector);
    if (!this.el) {
      throw new Error(`Element not found for selector: ${selector}`);
    }

    this.settings = {
      className: "sakura",
      fallSpeed: 1,
      maxSize: 14,
      minSize: 10,
      delay: 300,
      colors: [
        {
          gradientColorStart: "rgba(255, 183, 197, 0.9)",
          gradientColorEnd: "rgba(255, 197, 208, 0.9)",
          gradientColorDegree: 120,
        },
      ],
      lifeTime: 0,
      ...options,
    };

    this.el.style.overflowX = "hidden";
    this._running = false;
    this._rafId = null;
    this._timeoutId = null;
    this._lifeTimerId = null;
    this._activePetals = new Set();

    this._createPetal = this._createPetal.bind(this);
    this.start();
  }

  static _randomItem(arr) {
    return arr[Math.floor(Math.random() * arr.length)];
  }

  static _randomInt(min, max) {
    return Math.floor(Math.random() * (max - min + 1)) + min;
  }

  static _isInViewport(el) {
    const rect = el.getBoundingClientRect();
    const viewH = window.innerHeight || document.documentElement.clientHeight;
    const viewW = window.innerWidth || document.documentElement.clientWidth;
    return (
      rect.top >= 0 &&
      rect.left >= 0 &&
      rect.bottom <= viewH &&
      rect.right <= viewW
    );
  }

  _scheduleNext() {
    if (!this._running) return;
    this._timeoutId = window.setTimeout(() => {
      if (!this._running) return;
      this._rafId = window.requestAnimationFrame(this._createPetal);
    }, this.settings.delay);
  }

  _removePetal(petal) {
    this._activePetals.delete(petal);
    if (petal.parentNode) {
      petal.remove();
    }
  }

  _createPetal() {
    if (!this._running) return;
    this._scheduleNext();

    const blowAnimations = [
      "blow-soft-left",
      "blow-medium-left",
      "blow-soft-right",
      "blow-medium-right",
    ];
    const swayAnimations = [
      "sway-0",
      "sway-1",
      "sway-2",
      "sway-3",
      "sway-4",
      "sway-5",
      "sway-6",
      "sway-7",
      "sway-8",
    ];

    const blowAnim = Sakura._randomItem(blowAnimations);
    const swayAnim = Sakura._randomItem(swayAnimations);
    const fallTime =
      (document.documentElement.clientHeight * 0.007 + Math.round(Math.random() * 5)) *
      this.settings.fallSpeed;
    const blowDuration = (fallTime > 30 ? fallTime : 30) - 20 + Sakura._randomInt(0, 20);
    const swayDuration = Sakura._randomInt(2, 4);

    const petal = document.createElement("div");
    petal.className = this.settings.className;

    const height = Sakura._randomInt(this.settings.minSize, this.settings.maxSize);
    const width = height - Math.floor(Sakura._randomInt(0, this.settings.minSize) / 3);
    const color = Sakura._randomItem(this.settings.colors);

    const rTop = Sakura._randomInt(
      this.settings.maxSize,
      this.settings.maxSize + Math.floor(Math.random() * 10)
    );
    const rSide = Sakura._randomInt(1, Math.max(1, Math.floor(width / 4)));

    petal.style.background = `linear-gradient(${color.gradientColorDegree}deg, ${color.gradientColorStart}, ${color.gradientColorEnd})`;
    petal.style.animation = `fall ${fallTime}s linear 0s 1, ${blowAnim} ${blowDuration}s linear 0s infinite, ${swayAnim} ${swayDuration}s linear 0s infinite`;
    petal.style.borderRadius = `${rTop}px ${rSide}px`;
    petal.style.height = `${height}px`;
    petal.style.width = `${width}px`;
    petal.style.left = `${Math.random() * document.documentElement.clientWidth - 100}px`;
    petal.style.marginTop = `${-(Math.floor(Math.random() * 20) + 15)}px`;

    const handleAnimationCheck = () => {
      if (!Sakura._isInViewport(petal)) {
        this._removePetal(petal);
      }
    };

    petal.addEventListener("animationend", handleAnimationCheck);
    petal.addEventListener("animationiteration", handleAnimationCheck);

    if (this.settings.lifeTime > 0) {
      petal.dataset.sakuraExpires = String(Date.now() + this.settings.lifeTime);
    }

    this._activePetals.add(petal);
    this.el.appendChild(petal);
  }

  _startLifeTimer() {
    if (!this.settings.lifeTime || this._lifeTimerId !== null) return;
    this._lifeTimerId = window.setInterval(() => {
      const now = Date.now();
      for (const petal of this._activePetals) {
        const expires = Number(petal.dataset.sakuraExpires || 0);
        if (expires && expires < now) {
          this._removePetal(petal);
        }
      }
    }, 1000);
  }

  _stopLifeTimer() {
    if (this._lifeTimerId !== null) {
      window.clearInterval(this._lifeTimerId);
      this._lifeTimerId = null;
    }
  }

  start() {
    if (this._running) return;
    this._running = true;
    this._startLifeTimer();
    this._rafId = window.requestAnimationFrame(this._createPetal);
  }

  stop(graceful = false) {
    if (!this._running && graceful) return;
    this._running = false;

    if (this._timeoutId !== null) {
      window.clearTimeout(this._timeoutId);
      this._timeoutId = null;
    }
    if (this._rafId !== null) {
      window.cancelAnimationFrame(this._rafId);
      this._rafId = null;
    }

    if (!graceful) {
      this._stopLifeTimer();
      for (const petal of this._activePetals) {
        if (petal.parentNode) petal.remove();
      }
      this._activePetals.clear();
    }
  }
}
