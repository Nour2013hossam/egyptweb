"use client";

import { Canvas, useFrame } from "@react-three/fiber";
import { Environment, Float, Sparkles, Stars } from "@react-three/drei";
import { useRef } from "react";
import * as THREE from "three";

function Pyramid({ position }: { position: [number, number, number] }) {
  const ref = useRef<THREE.Mesh>(null);
  useFrame((state) => {
    if (!ref.current) return;
    ref.current.rotation.y = Math.sin(state.clock.elapsedTime * 0.2) * 0.06;
  });
  return (
    <mesh ref={ref} position={position} castShadow>
      <coneGeometry args={[1.8, 2.6, 4]} />
      <meshStandardMaterial color="#b08d37" roughness={0.35} metalness={0.55} />
    </mesh>
  );
}

function NileRibbon() {
  const ref = useRef<THREE.Mesh>(null);
  useFrame((state) => {
    if (ref.current) {
      ref.current.position.x = Math.sin(state.clock.elapsedTime * 0.3) * 0.25;
    }
  });
  return (
    <mesh ref={ref} rotation={[-Math.PI / 2, 0.1, 0]} position={[0, -0.95, -1]}>
      <planeGeometry args={[14, 2.2, 32, 32]} />
      <meshPhysicalMaterial color="#3d77c9" transmission={0.35} roughness={0.2} metalness={0.15} />
    </mesh>
  );
}

function CameraDrift() {
  useFrame((state) => {
    const t = state.clock.elapsedTime;
    state.camera.position.x = Math.sin(t * 0.18) * 0.7;
    state.camera.position.y = 1.8 + Math.sin(t * 0.22) * 0.12;
    state.camera.lookAt(0, 0, 0);
  });
  return null;
}

export default function DesertScene() {
  return (
    <Canvas shadows camera={{ position: [0, 1.8, 6], fov: 46 }} className="h-full w-full">
      <color attach="background" args={["#070c1e"]} />
      <fog attach="fog" args={["#1b2c59", 4, 14]} />
      <ambientLight intensity={0.4} />
      <directionalLight position={[2, 5, 2]} intensity={2.2} color="#ffd874" castShadow />
      <pointLight position={[-4, 2, -1]} intensity={1.3} color="#4e73f2" />
      <mesh receiveShadow rotation={[-Math.PI / 2, 0, 0]} position={[0, -1.2, 0]}>
        <planeGeometry args={[24, 24, 40, 40]} />
        <meshStandardMaterial color="#7d6332" roughness={0.95} />
      </mesh>
      <Float speed={1.2} rotationIntensity={0.3} floatIntensity={0.6}>
        <Pyramid position={[-2.2, 0, -0.8]} />
        <Pyramid position={[0.1, 0.2, 0]} />
        <Pyramid position={[2.4, -0.1, 0.2]} />
      </Float>
      <NileRibbon />
      <Sparkles count={180} scale={10} size={2} speed={0.2} color="#ffe7a0" />
      <Stars radius={70} depth={50} count={500} factor={2} saturation={0} fade />
      <Environment preset="sunset" />
      <CameraDrift />
    </Canvas>
  );
}
