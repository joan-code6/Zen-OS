# Zen OS

A beautiful, minimalist operating system interface built with React and Vite, featuring stunning glass morphism design inspired by iOS.

## Features

### 🔒 Lockscreen
- Elegant lockscreen with real-time clock
- Animated floating orbs
- Zen philosophy quotes
- Click anywhere to unlock (no password required)

### 🏠 Homescreen
- Glass morphism app grid
- Smooth animations with Framer Motion
- Status bar with system time
- Dock with quick access icons

### 📱 Built-in Apps

#### Calculator
- Functional calculator with glass design
- Basic arithmetic operations (+, -, ×, ÷)
- Beautiful button animations

#### Clock
- Analog clock with smooth animations
- Digital time display
- Current date

#### Notes
- Create and edit notes
- Sidebar for note navigation
- Glass morphism text inputs
- Auto-save functionality

#### Weather
- Current weather display
- 5-day forecast
- Humidity and wind information
- Beautiful weather icons

## Design Philosophy

Zen OS embraces a **refined minimalism** aesthetic with:
- **Typography**: Libre Baskerville for elegant displays, Jost for clean UI text
- **Colors**: Soft gradients with purple, blue, and pink accents
- **Glass Morphism**: iOS-inspired frosted glass effects throughout
- **Motion**: Smooth, fluid animations that feel organic and calming
- **Background**: Stunning mountain landscape with atmospheric gradient overlay

## Getting Started

### Install Dependencies
```bash
npm install
```

### Run Development Server
```bash
npm run dev
```

### Build for Production
```bash
npm run build
```

## Tech Stack

- **React 18** - UI framework
- **Vite** - Build tool and dev server
- **Framer Motion** - Animation library
- **CSS3** - Glass morphism and advanced styling
- **Google Fonts** - Libre Baskerville & Jost

## Project Structure

```
zen-os/
├── src/
│   ├── components/
│   │   ├── apps/
│   │   │   ├── Calculator.jsx
│   │   │   ├── Clock.jsx
│   │   │   ├── Notes.jsx
│   │   │   ├── Weather.jsx
│   │   │   └── AppWindow.css
│   │   ├── Lockscreen.jsx
│   │   ├── Lockscreen.css
│   │   ├── Homescreen.jsx
│   │   └── Homescreen.css
│   ├── App.jsx
│   ├── App.css
│   ├── main.jsx
│   └── index.css
├── index.html
├── package.json
└── vite.config.js
```

## Browser Support

Modern browsers with support for:
- CSS backdrop-filter
- CSS Grid
- ES6+ JavaScript
- SVG animations

## License

MIT