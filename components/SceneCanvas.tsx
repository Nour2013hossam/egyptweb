"use client";

import { Canvas, useFrame } from "@react-three/fiber";
import { Environment, Float, Stars } from "@react-three/drei";
import * as THREE from "three";
import { useRef } from "react";

function Pyramid({ position }: { position: [number, number, number] }) {
  const ref = useRef<THREE.Mesh>(null);
  useFrame((state) => {
    if (!ref.current) return;
    ref.current.rotation.y = Math.sin(state.clock.elapsedTime * 0.2) * 0.08;
  });

  return (
    <mesh ref={ref} position={position} castShadow>
      <coneGeometry args={[1.3, 1.8, 4]} />
      <meshStandardMaterial color="#caa15e" metalness={0.25} roughness={0.5} />
    </mesh>
  );
}

function NileRibbon() {
  return (
    <mesh rotation={[-Math.PI / 2.05, 0, 0]} position={[0, -0.75, -1]}>
      <planeGeometry args={[16, 2.4, 64, 64]} />
      <meshPhysicalMaterial
        color="#1f5da9"
        transmission={0.7}
        roughness={0.2}
        metalness={0.15}
        clearcoat={1}
      />
    </mesh>
  );
}

export default function SceneCanvas() {
  return (
    <Canvas shadows camera={{ position: [0, 1.8, 8], fov: 48 }} className="h-full w-full">
      <color attach="background" args={["#060b16"]} />
      <fog attach="fog" args={["#06112b", 6, 22]} />
      <ambientLight intensity={0.7} />
      <directionalLight position={[4, 8, 2]} intensity={2.6} color="#ffd98a" castShadow />
      <pointLight position={[-3, 2, 3]} intensity={0.9} color="#4f78d3" />
      <Float speed={1.4} rotationIntensity={0.2}>
        <Pyramid position={[-2.6, -0.1, 0]} />
        <Pyramid position={[0, 0.2, -0.4]} />
        <Pyramid position={[2.3, -0.05, -0.2]} />
      </Float>
      <NileRibbon />
      <Stars radius={60} depth={40} count={2600} factor={1.7} fade speed={0.5} />
      <Environment preset="sunset" />
    </Canvas>
  );
}
