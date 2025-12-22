# React Three Fiber Architecture

This project has been restructured to use **React Three Fiber** (R3F) and **@react-three/drei** for a more React-native approach to 3D rendering.

## New Architecture

### Components

1. **Scene.jsx** - Main Canvas component using `@react-three/fiber`
   - Sets up the Three.js renderer
   - Manages camera and controls
   - Wraps the 3D scene

2. **Model.jsx** - GLB/GLTF model loader
   - Uses `useGLTF` from drei to load models
   - Uses `useAnimations` from drei for animation handling
   - Exposes animation controls via ref

3. **Lights.jsx** - Scene lighting
   - Hemisphere and directional lights

4. **ViewerR3F.jsx** - Main viewer component
   - Connects Scene to the app
   - Handles model loading and animation updates
   - Provides interface to ControlsPanel

5. **ControlsPanel.jsx** - Updated to work with R3F
   - Simplified animation controls
   - Direct integration with R3F animation system

## Key Differences from Vanilla Three.js

- **Declarative**: Components instead of imperative code
- **React Integration**: Uses React hooks and state management
- **Automatic Updates**: R3F handles render loop automatically
- **Simpler Animation**: drei's `useAnimations` simplifies animation handling

## Usage

The app works the same way from the user's perspective:
1. Load a GLB file
2. Select an animation clip
3. Play/Pause animations
4. Seek through animation timeline

## Dependencies

- `@react-three/fiber@^8.15.0` - React renderer for Three.js
- `@react-three/drei@^9.88.0` - Helpers and utilities
- `three@^0.169.0` - Three.js core library
- `gltfjsx` - Tool for generating React components from GLB files (dev dependency)


