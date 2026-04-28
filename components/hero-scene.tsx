'use client';

import { Canvas, useFrame } from '@react-three/fiber';
import { Float, PerspectiveCamera, Sky, Stars } from '@react-three/drei';
import { useMemo, useRef } from 'react';
import * as THREE from 'three';

function DesertGround() {
  return (
    <mesh rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
      <planeGeometry args={[220, 220, 64, 64]} />
      <meshStandardMaterial color="#7e6032" roughness={0.95} metalness={0.05} />
    </mesh>
  );
}

function Pyramids() {
  return (
    <group position={[0, 0, -18]}>
      {[
        { s: 8, x: -12 },
        { s: 10, x: 0 },
        { s: 7.5, x: 11 }
      ].map((p, i) => (
        <mesh key={i} position={[p.x, p.s / 2, -6]} castShadow>
          <coneGeometry args={[p.s, p.s, 4]} />
          <meshPhysicalMaterial color="#b58a46" roughness={0.7} metalness={0.1} />
        </mesh>
      ))}
    </group>
  );
}

function Birds() {
  const flock = useRef<THREE.Group>(null);
  useFrame(({ clock }) => {
    if (!flock.current) return;
    flock.current.children.forEach((bird, index) => {
      bird.position.x = Math.sin(clock.elapsedTime * 0.24 + index) * 25;
      bird.position.y = 14 + Math.cos(clock.elapsedTime * 0.4 + index) * 1.8;
      bird.position.z = -24 + index * 0.4;
    });
  });

  return (
    <group ref={flock}>
      {Array.from({ length: 12 }).map((_, i) => (
        <mesh key={i} position={[i * 1.4, 14, -20]}>
          <boxGeometry args={[0.45, 0.06, 0.2]} />
          <meshBasicMaterial color="#fff" />
        </mesh>
      ))}
    </group>
  );
}

function DustParticles() {
  const points = useRef<THREE.Points>(null);
  const geometry = useMemo(() => {
    const g = new THREE.BufferGeometry();
    const positions = new Float32Array(1200 * 3);
    for (let i = 0; i < 1200; i += 1) {
      positions[i * 3] = (Math.random() - 0.5) * 120;
      positions[i * 3 + 1] = Math.random() * 24;
      positions[i * 3 + 2] = (Math.random() - 0.5) * 100;
    }
    g.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    return g;
  }, []);

  useFrame(({ clock }) => {
    if (!points.current) return;
    points.current.rotation.y = clock.elapsedTime * 0.02;
    points.current.position.y = Math.sin(clock.elapsedTime * 0.1) * 0.6;
  });

  return (
    <points ref={points} geometry={geometry}>
      <pointsMaterial color="#d4af37" size={0.08} transparent opacity={0.8} />
    </points>
  );
}

function CameraRig() {
  const cameraRef = useRef<THREE.PerspectiveCamera>(null);

  useFrame(({ mouse, clock }) => {
    if (!cameraRef.current) return;
    cameraRef.current.position.x = THREE.MathUtils.lerp(
      cameraRef.current.position.x,
      mouse.x * 1.6,
      0.04
    );
    cameraRef.current.position.y = THREE.MathUtils.lerp(
      cameraRef.current.position.y,
      7 + mouse.y * 0.6,
      0.04
    );
    cameraRef.current.position.z = 24 + Math.sin(clock.elapsedTime * 0.15) * 0.7;
    cameraRef.current.lookAt(0, 4, -12);
  });

  return <PerspectiveCamera ref={cameraRef} makeDefault fov={42} position={[0, 7, 24]} />;
}

export function HeroScene() {
  return (
    <Canvas shadows dpr={[1, 2]} className="absolute inset-0">
      <color attach="background" args={['#040611']} />
      <fog attach="fog" args={['#0d1122', 35, 110]} />
      <CameraRig />
      <Sky sunPosition={[15, 8, -30]} turbidity={8} rayleigh={0.8} mieCoefficient={0.02} />
      <Stars radius={80} depth={20} count={2500} factor={4} fade speed={0.3} />
      <ambientLight intensity={0.25} />
      <directionalLight
        position={[12, 18, 10]}
        intensity={2.2}
        color="#fdd476"
        castShadow
        shadow-mapSize-width={2048}
        shadow-mapSize-height={2048}
      />
      <pointLight position={[0, 10, -8]} intensity={2.2} color="#d4af37" />
      <Float speed={1.2} rotationIntensity={0.1} floatIntensity={0.15}>
        <Pyramids />
      </Float>
      <DesertGround />
      <Birds />
      <DustParticles />
    </Canvas>
  );
}
