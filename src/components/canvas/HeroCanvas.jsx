import React, { Suspense } from 'react';
import { Canvas } from '@react-three/fiber';
import { OrbitControls, Environment, Stars } from '@react-three/drei';
import FloatingObjects from './FloatingObjects';

const HeroCanvas = () => {
  return (
    <div className="canvas-container" style={{ position: 'absolute', top: 0, left: 0, width: '100vw', height: '100vh', zIndex: 0 }}>
      <Canvas
        camera={{ position: [0, 0, 7], fov: 60 }}
        gl={{ antialias: true, alpha: true }}
      >
        <Suspense fallback={null}>
          <ambientLight intensity={0.5} />
          <directionalLight position={[10, 10, 5]} intensity={1.5} color="#00f0ff" />
          <directionalLight position={[-10, -10, -5]} intensity={1} color="#7000ff" />
          <pointLight position={[0, -5, 5]} intensity={0.5} color="#ff0055" />
          
          <Stars radius={100} depth={50} count={5000} factor={4} saturation={0} fade speed={1} />
          
          <FloatingObjects />
          
          <Environment preset="city" />
          
          {/* subtle auto-rotation or let scroll handle it */}
          <OrbitControls 
            enableZoom={false} 
            enablePan={false}
            autoRotate
            autoRotateSpeed={0.5}
            maxPolarAngle={Math.PI / 2 + 0.3}
            minPolarAngle={Math.PI / 2 - 0.3}
          />
        </Suspense>
      </Canvas>
    </div>
  );
};

export default HeroCanvas;
