# World Clock Web App

A lightweight, fully-client web application that displays the current time for major cities around the world. It updates every second, supports searching, dark/light mode, and automatically highlights your local time.

## Features

- **Modern UI** – responsive cards with hover effects and subtle animations.
- **Full-time zone support** – uses `Intl.DateTimeFormat` with IANA zones for accurate daylight-saving handling.
- **Search** – filter cities in real time.
- **Dark / Light toggle** – remembers your choice via `localStorage`.
- **Your local clock highlighted** – instantly see the time where you are.

## How to run

1. Clone or download this repository into a folder (e.g., `WORLD-CLOCK`).
2. Open `index.html` in any modern browser (Chrome, Edge, Firefox, Safari). No server is required; it runs entirely client-side.
3. Use the search box or toggle theme as desired.

> **Tip:** If you want to host it on a static site, simply upload the three files (`index.html`, `style.css`, `script.js`) and any additional assets.
