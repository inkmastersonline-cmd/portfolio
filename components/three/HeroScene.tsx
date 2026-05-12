"use client";

import { useRef } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { MeshDistortMaterial, Environment } from "@react-three/drei";
import * as THREE from "three";

function DistortedSphere() {
  const meshRef = useRef<THREE.Mesh>(null);
  const { mouse } = useThree();

  useFrame(() => {
    if (!meshRef.current) return;
    meshRef.current.rotation.y += 0.004;
    meshRef.current.rotation.x += 0.0015;
    // Subtle mouse influence — dampened to avoid dizziness
    meshRef.current.rotation.y += mouse.x * 0.002;
    meshRef.current.rotation.x += mouse.y * 0.001;
  });

  return (
    <mesh ref={meshRef} castShadow>
      <sphereGeometry args={[1.6, 128, 128]} />
      <MeshDistortMaterial
        color="#ff5e3a"
        roughness={0.12}
        metalness={0.65}
        distort={0.42}
        speed={2.2}
        envMapIntensity={1.4}
      />
    </mesh>
  );
}

function OuterRing() {
  const ringRef = useRef<THREE.Mesh>(null);

  useFrame(() => {
    if (!ringRef.current) return;
    ringRef.current.rotation.z += 0.003;
    ringRef.current.rotation.x += 0.001;
  });

  return (
    <mesh ref={ringRef} rotation={[Math.PI / 2.4, 0, 0]}>
      <torusGeometry args={[2.4, 0.012, 8, 120]} />
      <meshBasicMaterial color="#ff5e3a" transparent opacity={0.18} />
    </mesh>
  );
}

export default function HeroScene() {
  return (
    <Canvas
      camera={{ position: [0, 0, 5], fov: 42 }}
      gl={{ antialias: true, alpha: true }}
      dpr={[1, 1.5]}
      style={{ background: "transparent" }}
    >
      <ambientLight intensity={0.6} />
      <directionalLight position={[4, 6, 4]} intensity={1.2} />
      <pointLight position={[-4, -2, -4]} color="#ff5e3a" intensity={3} />
      <DistortedSphere />
      <OuterRing />
      <Environment preset="city" />
    </Canvas>
  );
}
