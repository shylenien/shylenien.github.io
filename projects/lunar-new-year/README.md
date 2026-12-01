# Lunar New Year Countdown With Sakura 🌸🎆

A lightweight, responsive Lunar New Year countdown web app featuring falling sakura petals, interactive fireworks, festive audio, and automatic Vietnamese Lunar New Year date detection (2027–2037).

[![CodeQL](https://github.com/shylenien/lny-countdown/actions/workflows/codeql.yml/badge.svg)](https://github.com/shylenien/lny-countdown/actions/workflows/codeql.yml)
[![Deploy to GitHub Pages](https://github.com/shylenien/lny-countdown/actions/workflows/pages.yml/badge.svg)](https://github.com/shylenien/lny-countdown/actions/workflows/pages.yml)
[![License: MIT](https://img.shields.io/badge/License-MIT-pink.svg)](LICENSE)

## ✨ Features

- **Automatic Lunar New Year Calendar (2027–2037)**: Automatically targets the next Vietnamese Lunar New Year (`GMT+7`) and displays the corresponding Can Chi & Zodiac year.
- **Falling Sakura Petals**: Powered by an optimized ES6+ [Sakura.js](dist/sakura.js) with zero memory leaks and GPU-friendly CSS animations.
- **Canvas Fireworks**: Transparent-overlay particle fireworks engine with audio pooling (`bum.mp3`) and automatic pause when the browser tab is hidden.
- **Festive Audio & Controls**:
  - **Sound On/Off**: Plays `happy_new_year.mp3` in a loop and enables fireworks + final 10-second countdown sound (`countdownsound.mp3`).
  - **Sakura**: Toggle falling cherry blossom petals.
  - **Fireworks**: Preview or toggle the fireworks display anytime.
- **Responsive Glassmorphism UI**: Adapts smoothly from desktop to mobile (`2×2` grid on small screens) with a crisp vector [favicon](assets/img/favicon.svg).

## 📁 Project Structure

```text
├── .github/
│   ├── dependabot.yml        # Weekly grouped GitHub Actions updates
│   └── workflows/
│       ├── codeql.yml        # CodeQL security scanning
│       └── pages.yml         # GitHub Pages auto-deployment
├── assets/
│   ├── audio/
│   │   ├── bum.mp3
│   │   ├── countdownsound.mp3
│   │   └── happy_new_year.mp3
│   └── img/
│       ├── favicon.svg
│       └── logo.jpg
├── css/
│   ├── img/bg.jpg
│   └── style.css
├── dist/
│   ├── sakura.css / sakura.min.css
│   └── sakura.js / sakura.min.js
├── js/
│   ├── app.js                # Fireworks canvas engine
│   └── main.js               # Countdown logic & UI controls
├── index.html
└── LICENSE
```

## 🚀 Run Locally

No build step is required. Open `index.html` with a local static server (e.g., VS Code Live Server or Python):

```bash
python -m http.server 8080
```

Then visit `http://localhost:8080`.

## 📄 License

This project is licensed under the [MIT License](../../LICENSE) — Copyright © 2026 Shylenien.
