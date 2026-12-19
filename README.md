# Noise Pollution Monitoring System (IoT)

IoT system that measures environmental sound levels with an **ESP8266 NodeMCU** and an analog sound sensor, shows readings on an I2C LCD and sends them to **Arduino IoT Cloud**. This repository holds the project website and live dashboard.

![Home](screenshots/1.jpg)

## Features
- Live dB gauge with Quiet / Moderate / Loud status
- Statistics (current, average, peak, minimum) and a history chart (Chart.js)
- Hardware section with components and pin connections
- Responsive design

## Hardware
ESP8266 NodeMCU · analog sound sensor · 16×2 I2C LCD · jumper wires · USB power

## Tech stack
HTML, CSS, JavaScript, Chart.js, Arduino IoT Cloud

> The dashboard currently runs with simulated readings. To show live data, add your Arduino IoT Cloud client ID, client secret and thing ID in `script.js`, ideally through a small backend so the secret isn't exposed in the browser.

## Run locally
Open `index.html` with a local server (for example VS Code Live Server).

## Screenshots
| Live dashboard | Hardware | About |
|---|---|---|
| ![](screenshots/2.jpg) | ![](screenshots/3.jpg) | ![](screenshots/4.jpg) |
