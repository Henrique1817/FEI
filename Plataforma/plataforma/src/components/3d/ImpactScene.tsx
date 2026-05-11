"use client";

import { Canvas, useFrame } from "@react-three/fiber";
import { useRef } from "react";
import * as THREE from "three";

function FloatingRings() {
  const groupRef = useRef<THREE.Group>(null);

  useFrame(({ clock }) => {
    if (!groupRef.current) return;
    groupRef.current.rotation.y = clock.elapsedTime * 0.2;
    groupRef.current.position.y = Math.sin(clock.elapsedTime * 0.8) * 0.2;
  });

  return (
    <group ref={groupRef}>
      <mesh rotation={[0.6, 0.4, 0]}>
        <torusGeometry args={[2.4, 0.06, 24, 120]} />
        <meshStandardMaterial color="#22c55e" roughness={0.3} metalness={0.1} />
      </mesh>
      <mesh rotation={[0.2, 1.2, 0]}>
        <torusGeometry args={[1.7, 0.05, 24, 120]} />
        <meshStandardMaterial color="#14532d" roughness={0.4} metalness={0.2} />
      </mesh>
    </group>
  );
}

export default function ImpactScene() {
  return (
    <div className="pointer-events-none absolute inset-0 -z-10 opacity-60">
      <Canvas camera={{ position: [0, 0, 5], fov: 55 }}>
        <ambientLight intensity={0.8} />
        <directionalLight position={[2, 3, 4]} intensity={1.2} />
        <FloatingRings />
      </Canvas>
    </div>
  );
}
