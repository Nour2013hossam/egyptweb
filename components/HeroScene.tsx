'use client';

import { Canvas, useFrame } from '@react-three/fiber';
import { Environment, Float, OrbitControls, Sparkles, Stars } from '@react-three/drei';
import { useMemo, useRef } from 'react';
import * as THREE from 'three';

type PyramidProps = {
  position: [number, number, number];
  scale?: number;
};

function Pyramid({ position, scale = 1 }: PyramidProps) {
  const meshRef = useRef<THREE.Mesh>(null);

  useFrame(({ clock, pointer }) => {
    if (!meshRef.current) return;
    meshRef.current.rotation.y = pointer.x * 0.15 + clock.getElapsedTime() * 0.08;
    meshRef.current.position.y = position[1] + Math.sin(clock.getElapsedTime() * 0.8) * 0.04;
  });

  return (
    <mesh ref={meshRef} position={position} scale={scale} castShadow receiveShadow>
      <coneGeometry args={[1.3, 1.7, 4]} />
      <meshStandardMaterial color="#b69348" metalness={0.42} roughness={0.45} />
    </mesh>
  );
}

function Birds() {
  const birds = useMemo(
    () => Array.from({ length: 15 }, () => new THREE.Vector3((Math.random() - 0.5) * 16, Math.random() * 4 + 1, (Math.random() - 0.5) * 12)),
    []
  );

  return (
    <group>
      {birds.map((bird, index) => (
        <Float key={index} speed={2 + index * 0.1} rotationIntensity={0.3} floatIntensity={0.2}>
          <mesh position={[bird.x, bird.y, bird.z]} scale={0.05}>
            <sphereGeometry args={[1, 6, 6]} />
            <meshBasicMaterial color="#ffffff" />
          </mesh>
        </Float>
      ))}
    </group>
  );
}

function DesertGround() {
  return (
    <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -1.25, 0]} receiveShadow>
      <planeGeometry args={[60, 60, 80, 80]} />
      <meshStandardMaterial color="#8b6f3f" roughness={1} metalness={0.05} />
    </mesh>
  );
}

export default function HeroScene() {
  return (
    <Canvas shadows camera={{ position: [0, 2.5, 8], fov: 48 }}>
      <color attach="background" args={['#1d2a44']} />
      <fog attach="fog" args={['#6b7da1', 8, 28]} />
      <hemisphereLight intensity={0.25} color="#eef3ff" groundColor="#563f20" />
      <directionalLight
        intensity={2.3}
        position={[5, 6, 1]}
        color="#ffd27e"
        castShadow
        shadow-mapSize-width={1024}
        shadow-mapSize-height={1024}
      />
      <spotLight position={[0, 8, -5]} angle={0.4} intensity={1.8} color="#f8ba59" />
      <Stars radius={100} depth={50} count={1000} factor={2} saturation={0} fade speed={0.7} />
      <Environment preset="sunset" />
      <DesertGround />
      <Pyramid position={[-2.3, -0.25, 0.5]} scale={1.3} />
      <Pyramid position={[0.2, -0.4, -0.2]} scale={1.8} />
      <Pyramid position={[2.7, -0.3, 0.3]} scale={1.15} />
      <Birds />
      <Sparkles count={150} scale={15} size={2.5} speed={0.3} color="#f5d496" opacity={0.5} />
      <OrbitControls
        enablePan={false}
        enableZoom={false}
        maxPolarAngle={Math.PI / 2.05}
        minPolarAngle={Math.PI / 3}
        autoRotate
        autoRotateSpeed={0.45}
      />
    </Canvas>
  );
}
