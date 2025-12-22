# GLB/GLTF 3D Model Viewer - React

A production-ready React application for viewing and animating GLB/GLTF 3D models using Three.js.

## Features

- 🎨 Modern, responsive UI with brand colors
- 🎬 Animation playback controls (Play, Pause, Seek)
- 📦 Chunk navigation (Previous/Next)
- 🎯 Jump to Spread/Assembly sections
- 📁 File upload and URL loading
- ⚡ Optimized performance with React hooks
- 🛡️ Error boundaries for robust error handling
- 📱 Mobile-responsive design

## Tech Stack

- **React 18** - UI framework
- **Three.js** - 3D rendering
- **Vite** - Build tool and dev server
- **ESLint** - Code linting

## Project Structure

```
src/
├── components/          # React components
│   ├── Header.jsx      # Header with title and logo
│   ├── Viewer.jsx      # 3D viewer canvas
│   ├── ControlsPanel.jsx # Animation controls
│   └── ErrorBoundary.jsx # Error handling
├── hooks/              # Custom React hooks
│   ├── useThreeScene.js # Three.js scene management
│   └── useAnimation.js  # Animation playback logic
├── utils/              # Utility functions
│   ├── animationUtils.js # Animation helpers
│   └── sceneUtils.js    # Scene utilities
├── constants/          # Constants and theme
│   └── theme.js         # Brand colors and defaults
├── App.jsx             # Main app component
├── main.jsx            # Entry point
└── index.css           # Global styles
```

## Installation

```bash
npm install
```

## Development

```bash
npm run dev
```

The app will be available at `http://localhost:3000`

## Build

```bash
npm run build
```

Output will be in the `dist` directory.

## Usage

1. Load a GLB/GLTF file by:
   - Clicking "File" and selecting a local file
   - Entering a URL in the "URL" field and clicking "Load"

2. Control playback:
   - Use "Play" and "Pause" buttons
   - Drag the seek slider to scrub through the animation
   - Use "«Prev" and "Next»" to navigate chunks
   - Use "Spread" and "Assembly" to jump to specific sections

3. Adjust settings:
   - Change FPS to match your animation frame rate
   - Adjust chunk frames for navigation granularity

## Production Considerations

- Code splitting for Three.js library
- Error boundaries for graceful error handling
- Optimized re-renders with React hooks
- Responsive design for mobile devices
- Clean component architecture for maintainability

## License

MIT

