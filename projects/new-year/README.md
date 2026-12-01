# New Year Countdown With Fireworks

An interactive New Year countdown web app with a fireworks display over Hanoi by night, background music, synthesized firework sound effects, and a midnight preview mode.

## Features

- **Live New Year Countdown:** Drift-free countdown to January 1 of the upcoming year with two-digit padded `tabular-nums` counters and a live year progress bar.
- **Interactive Fireworks:** Powered by `fireworks-js` with click-to-launch rockets in the sky, adaptive particle density for mobile/desktop, automatic pause when switching tabs, and `prefers-reduced-motion` support.
- **Music & Sound Effects:**
  - Background music player using `assets/audio/happy_new_year.mp3` (with a built-in Web Audio *Auld Lang Syne* fallback melody if the audio file cannot be played).
  - Synthesized Web Audio API firework burst sound effects (no external sound files required).
- **Preview Midnight:** Test a 10-second countdown into the `Happy New Year!` celebration state anytime.
- **Fullscreen & Keyboard Shortcuts:**
  - `Space` — Pause / Play fireworks
  - `B` — Toggle background music
  - `M` — Toggle firework sound effects
  - `F` — Toggle fullscreen mode

## Project Structure

```text
.
├── .github/
│   ├── codeql/codeql-config.yml
│   ├── workflows/
│   │   ├── ci.yml
│   │   └── codeql.yml
│   └── dependabot.yml
├── assets/
│   ├── audio/happy_new_year.mp3
│   ├── icons/
│   │   ├── favicon.svg
│   │   └── logo.svg
│   └── images/hanoi-by-night.jpg
├── css/app.css
├── js/
│   ├── app.js
│   └── fireworks.js
├── index.html
├── LICENSE
└── README.md
```

## Getting Started

Serve the project folder with any static web server (for example, Python's built-in HTTP server or VS Code Live Server):

```bash
python -m http.server 8080
```

Then open `http://localhost:8080` in your browser.

## License

Licensed under the [MIT License](../../LICENSE).
