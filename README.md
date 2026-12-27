<p align="center">
  <img src="docs/banner.svg" alt="Noise Pollution Monitor Banner" width="100%" />
</p>

<h1 align="center">Noise Pollution Monitoring System (IoT)</h1>

<p align="center">
  An IoT environmental sound monitoring dashboard built for an <strong>ESP8266 NodeMCU</strong>, analog sound sensor, 16×2 I2C LCD, and <strong>Arduino IoT Cloud</strong> — featuring a live dB gauge, real-time statistics, Chart.js history graph, and hardware wiring guide.
</p>

<p align="center">
  <img src="https://img.shields.io/badge/License-MIT-green.svg" alt="MIT License" />
  <img src="https://img.shields.io/badge/HTML5-E34F26?logo=html5&logoColor=white" alt="HTML5" />
  <img src="https://img.shields.io/badge/CSS3-1572B6?logo=css3&logoColor=white" alt="CSS3" />
  <img src="https://img.shields.io/badge/JavaScript-F7DF1E?logo=javascript&logoColor=black" alt="JavaScript" />
  <img src="https://img.shields.io/badge/Chart.js-FF6384?logo=chartdotjs&logoColor=white" alt="Chart.js" />
  <img src="https://img.shields.io/badge/Hardware-ESP8266-00979D?logo=arduino&logoColor=white" alt="ESP8266 Arduino" />
  <a href="https://anushka10-18.github.io/Noise-Pollution-Monitoring/"><img src="https://img.shields.io/badge/Live%20Demo-GitHub%20Pages-222222?logo=githubpages&logoColor=white" alt="Live Demo" /></a>
</p>

<p align="center">
  <strong><a href="https://anushka10-18.github.io/Noise-Pollution-Monitoring/">Open Live Website</a></strong>
</p>

---

## Table of Contents

- [Project Overview](#project-overview)
- [Problem Statement & Solution](#problem-statement--solution)
- [Key Features](#key-features)
- [Screenshots](#screenshots)
- [Technology Stack & Hardware](#technology-stack--hardware)
- [How It Works](#how-it-works)
- [System Architecture](#system-architecture)
- [Installation & Setup](#installation--setup)
- [Running Locally](#running-locally)
- [Project Structure](#project-structure)
- [Future Improvements](#future-improvements)
- [Contributing](#contributing)
- [License](#license)

---

## Project Overview

This repository contains the web monitoring dashboard for an **IoT Noise Pollution Monitoring System**. The physical hardware setup uses an **ESP8266 NodeMCU** with an analog sound sensor and 16×2 I2C LCD to measure sound intensity and push readings to **Arduino IoT Cloud**, while the responsive web dashboard visualizes current levels, peak/average statistics, threshold alerts, and recent history.

> **Demo Mode Note:** By default, `script.js` calls `simulateData()` every 2 seconds to generate demo readings (`0–90 dB`). Commented-out Arduino IoT Cloud REST API code is provided in `script.js` for live integration.

---

## Problem Statement & Solution

| Problem | Proposed Solution |
| --- | --- |
| Urban and campus noise levels fluctuate continuously and are hard to track with standalone handheld meters. | Pair a low-cost **ESP8266 + sound sensor** node with a cloud-ready web dashboard displaying live decibel levels, Quiet / Moderate / High status thresholds, peak/average metrics, and a rolling history chart. |

---

## Key Features

Verified from `index.html` and `script.js`:

- **Live dB Gauge** — Rotating semicircular gauge displaying decibel values (`0–90 dB` scale) updated every 2 seconds.
- **Noise Status Classification:**
  - `≤ 50 dB` → **Quiet** (green badge)
  - `51–74 dB` → **Moderate** (amber badge)
  - `≥ 75 dB` → **High Noise!** (red badge)
- **Live Statistics Cards** — Tracks current dB, peak dB, running average dB (across up to 100 readings), and last update timestamp.
- **History Chart (Chart.js)** — Smooth line chart displaying the latest 20 readings with responsive dark-theme styling.
- **About & Technical Specifications Sections** — Hardware component list and pin connection details.
- **Responsive Navigation & Mobile Menu** — Sticky navigation with scroll-spy active links, smooth scrolling, and hamburger drawer.
- **Contact Form Integration** — Ready for FormSubmit.co (`YOUR_EMAIL_HERE` placeholder).
- **Arduino IoT Cloud Hook** — Pre-written (commented) OAuth2 token + property fetch integration in `script.js`.

---

## Screenshots

![Home](screenshots/1.jpg)

| Live Dashboard | Hardware | About |
| :---: | :---: | :---: |
| ![Live Dashboard](screenshots/2.jpg) | ![Hardware](screenshots/3.jpg) | ![About](screenshots/4.jpg) |

---

## Technology Stack & Hardware

### Software
- **Frontend:** HTML5, CSS3 (`style.css`), Vanilla JavaScript (`script.js`)
- **Charts & Icons:** Chart.js (CDN), Font Awesome 6.4.0 (CDN)
- **Cloud Platform:** Arduino IoT Cloud REST API (`api2.arduino.cc`)

### Hardware
- **ESP8266 NodeMCU**
- **Analog Sound Sensor**
- **16×2 I2C LCD Display**
- **Jumper Wires & USB Power**

---

## How It Works

1. The browser initializes the Chart.js line chart, mobile menu, smooth scroll, and scroll-spy navigation on `DOMContentLoaded`.
2. Every 2 seconds, `simulateData()` feeds a value (0–90 dB) into `updateGauge()` — or `fetchRealData()` polls Arduino IoT Cloud once configured.
3. `updateGauge()` rotates the gauge marker, updates the status badge (Quiet / Moderate / High), updates current/peak/average statistics, and appends the reading to the rolling 20-point Chart.js graph.

---

## System Architecture

```mermaid
flowchart LR
    MIC[Analog Sound Sensor] --> MCU[ESP8266 NodeMCU]
    MCU --> LCD[16x2 I2C LCD Display]
    MCU -->|Wi-Fi| CLOUD[Arduino IoT Cloud]
    CLOUD -.->|REST API / Demo Fallback| JS[Dashboard - script.js]
    JS --> UI[Live Gauge + Stats + Chart.js]
```

---

## Installation & Setup

No build step or package manager required.

```bash
git clone https://github.com/anushka10-18/Noise-Pollution-Monitoring.git
cd Noise-Pollution-Monitoring
```

*(Optional)* To connect live Arduino IoT Cloud data, uncomment the API section in `script.js`, switch `simulateData()` to `fetchRealData()`, and configure your `CLIENT_ID`, `CLIENT_SECRET`, and `THING_ID` — **recommended via a small backend proxy** so credentials aren't exposed client-side.

*(Optional)* Replace `YOUR_EMAIL_HERE` in `index.html`'s contact form `action` URL with your FormSubmit.co email.

---

## Running Locally

- **Option 1:** Open `index.html` using **VS Code Live Server**.
- **Option 2:** Run a quick local server with Python:
  ```bash
  python -m http.server 8000
  ```
  Then open `http://localhost:8000`.

---

## Project Structure

```text
Noise-Pollution-Monitoring/
├── .gitignore
├── LICENSE             # MIT License
├── README.md           # Project documentation
├── index.html          # Main dashboard & project sections
├── script.js           # Gauge, stats, Chart.js & Arduino Cloud hook
├── style.css           # Dark-theme responsive styling
├── docs/
│   └── banner.svg      # Repository banner
└── screenshots/
    ├── 1.jpg           # Home screen
    ├── 2.jpg           # Live monitoring dashboard
    ├── 3.jpg           # Hardware specifications
    └── 4.jpg           # About section
```

---

## Future Improvements

- Add a lightweight backend proxy (Flask/Node.js) to keep Arduino IoT Cloud OAuth credentials secure.
- Add the ESP8266 Arduino `.ino` firmware sketch directly inside a `firmware/` folder.
- Persist historical readings and support CSV export for noise trend analysis.
- Add configurable threshold alerts (audio/browser notifications) for sustained high dB levels.

---

## Contributing

Contributions are welcome! Fork the repo, create a branch, commit your changes, and open a Pull Request.

---

## License

This project is licensed under the **MIT License** — see the [LICENSE](LICENSE) file for details.
