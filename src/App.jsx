import React, { useState, Suspense } from 'react';
import { Canvas } from '@react-three/fiber';
import { OrbitControls, Stage } from '@react-three/drei';
import Model from './Model';

export default function App() {
  const [fileUrl, setFileUrl] = useState(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);

  const stepSize = 14; // Half-second jumps for precision

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      if (fileUrl) URL.revokeObjectURL(fileUrl);
      setFileUrl(URL.createObjectURL(file));
      setCurrentTime(0);
      setIsPlaying(false);
    }
  };

  return (
    <div style={{ width: '100vw', height: '100vh', display: 'flex', flexDirection: 'column', background: '#f4f4f4' }}>
      <nav style={{ padding: '20px', background: '#333A47', color: 'white', display: 'flex', gap: '15px', alignItems: 'center' }}>
        <input type="file" accept=".glb,.gltf" onChange={handleFileChange} />

        {fileUrl && (
          <>
            <div style={{ display: 'flex', gap: '8px' }}>
              <button onClick={() => { setIsPlaying(false); setCurrentTime(prev => Math.max(0, prev - stepSize)); }} style={btnStyleSecondary}>« Prev</button>

              <button onClick={() => setIsPlaying(!isPlaying)} style={btnStyle}>
                {isPlaying ? 'STOP / PAUSE' : 'START PLAY'}
              </button>

              <button onClick={() => { setIsPlaying(false); setCurrentTime(prev => Math.min(duration, prev + stepSize)); }} style={btnStyleSecondary}>Next »</button>
            </div>

            <div style={{ display: 'flex', alignItems: 'center', gap: '10px', flex: 1 }}>
              <span style={{ fontSize: '12px' }}>{currentTime.toFixed(2)}s</span>
              <input
                type="range"
                min="0"
                max={duration || 1}
                step="0.01"
                value={currentTime}
                onChange={(e) => { setIsPlaying(false); setCurrentTime(parseFloat(e.target.value)); }}
                style={{ flex: 1, accentColor: '#BB3B17' }}
              />
              <span style={{ fontSize: '12px' }}>{duration.toFixed(2)}s</span>
            </div>
          </>
        )}
      </nav>

      <div style={{ flex: 1 }}>
        <Canvas shadows>
          <Suspense fallback={null}>
            <Stage adjustCamera intensity={0.5} environment="city">
              {fileUrl && (
                <Model
                  key={fileUrl}
                  url={fileUrl}
                  isPlaying={isPlaying}
                  currentTime={currentTime}
                  setCurrentTime={setCurrentTime}
                  setDuration={setDuration}
                />
              )}
            </Stage>
          </Suspense>
          <OrbitControls makeDefault />
        </Canvas>
      </div>
    </div>
  );
}

const btnStyle = { padding: '10px 20px', background: '#BB3B17', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer', fontWeight: 'bold' };
const btnStyleSecondary = { padding: '10px 15px', background: '#4A5568', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer' };