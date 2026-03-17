import React, { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { Float, Billboard, Image, Sparkles } from '@react-three/drei';

const TechLogo = ({ position, url, size = 1, floatSpeed = 2, rotationIntensity = 1, floatIntensity = 2 }) => {
  return (
    <Float speed={floatSpeed} rotationIntensity={rotationIntensity} floatIntensity={floatIntensity} position={position}>
      <Billboard>
        <Image 
          url={url} 
          transparent 
          opacity={0.95} 
          scale={[size, size, 1]} 
          toneMapped={false}
        />
      </Billboard>
    </Float>
  );
};

const FloatingObjects = () => {
  const groupRef = useRef();

  useFrame((state) => {
    if (groupRef.current) {
      groupRef.current.rotation.y = state.clock.getElapsedTime() * 0.05;
      // Slight vertical bob for the entire group
      groupRef.current.position.y = Math.sin(state.clock.getElapsedTime()) * 0.2;
    }
  });

  return (
    <group>
      {/* Background data particles for a microservices/network feel */}
      <Sparkles count={200} scale={12} size={4} speed={0.4} opacity={0.3} color="#00f0ff" />
      <Sparkles count={100} scale={10} size={6} speed={0.2} opacity={0.2} color="#7000ff" />

      <group ref={groupRef}>
        {/* Right side cluster - prominent */}
        <TechLogo 
          position={[3.5, 0.5, 0]} 
          url="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/java/java-original.svg" 
          size={1.6}
          floatSpeed={1.5}
        />
        
        <TechLogo 
          position={[5.5, -1.5, -2]} 
          url="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/spring/spring-original.svg" 
          size={1.4}
          floatSpeed={2}
          rotationIntensity={1.5}
        />
        
        <TechLogo 
          position={[2.5, -2.5, 1]} 
          url="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/kubernetes/kubernetes-plain.svg" 
          size={1.3}
          floatSpeed={1.8}
          floatIntensity={2.5}
        />

        {/* Top/Back right */}
        <TechLogo 
          position={[4, 3, -3]} 
          url="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/postgresql/postgresql-original.svg" 
          size={1.2}
          floatSpeed={2}
          floatIntensity={1.5}
        />

        <TechLogo 
          position={[1.5, 3.5, -4]} 
          url="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/apachekafka/apachekafka-original.svg" 
          size={1.2}
          floatSpeed={1.5}
        />

        {/* Background left (behind the text overlay) */}
        <TechLogo 
          position={[-3.5, -3, -4]} 
          url="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/docker/docker-original.svg" 
          size={1.5}
          floatSpeed={2.2}
          rotationIntensity={2}
        />

        <TechLogo 
          position={[-4.5, 2.5, -5]} 
          url="https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/googlecloud/googlecloud-original.svg" 
          size={1.4}
          floatSpeed={2}
          rotationIntensity={1}
        />
      </group>
    </group>
  );
};

export default FloatingObjects;
