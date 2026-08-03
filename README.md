# Mobile Sidebar

A lightweight, responsive off-canvas sidebar menu built with vanilla HTML, CSS, and JavaScript — no frameworks or dependencies.

## Features

- 📱 **Mobile-first** — the toggle button is hidden automatically on desktop (≥768px) via a media query
- 🎬 **Smooth slide-in animation** using CSS transitions
- 🌓 **Dark overlay backdrop** that fades in behind the sidebar
- ✖️ **Multiple ways to close** — close button, clicking the overlay, or clicking outside the sidebar
- 🪶 **Zero dependencies** — pure HTML/CSS/JS, easy to drop into any project

## Demo

Open `index.html` in a browser and resize the window below 768px width to see the hamburger menu button appear.

## Usage

1. Clone the repo:
   ```bash
   git clone https://github.com/<your-username>/mobile-sidebar.git
   cd mobile-sidebar
   ```
2. Open `index.html` directly in a browser, or serve it locally:
   ```bash
   npx serve .
   ```

## Project Structure

```
.
├── index.html    # Markup for the menu button, sidebar, and overlay
├── style.css     # Sidebar styling, transitions, and responsive behavior
└── index.js      # Toggle logic for opening/closing the sidebar
```

## How It Works

- Clicking the **☰** button adds an `active` class to the sidebar and overlay, sliding the sidebar into view.
- Clicking the **✕** button, the overlay, or the page background removes the `active` class, sliding the sidebar back out.

## License

[MIT](LICENSE)
