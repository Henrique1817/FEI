"use client";

import { Canvas, useFrame } from "@react-three/fiber";
import { useRef } from "react";
import * as THREE from "three";

function RetroGrid() {
  const gridRef = useRef<THREE.GridHelper>(null);

  useFrame((state) => {
    if (gridRef.current) {
      // Move the grid towards the camera to simulate forward movement
      gridRef.current.position.z = (state.clock.elapsedTime * 2) % 2;
    }
  });

  return (
    <group position={[0, -2, 0]}>
      <gridHelper 
        ref={gridRef}
        args={[100, 100, "#39ff14", "#18181b"]} 
        position={[0, 0, 0]}
      />
    </group>
  );
}

export default function WebGLBackground() {
  return (
    <div className="absolute inset-0 z-0 opacity-40 pointer-events-none">
      <Canvas camera={{ position: [0, 2, 10], fov: 60 }}>
        <fog attach="fog" args={["#09090b", 5, 25]} />
        <ambientLight intensity={0.5} />
        <RetroGrid />
      </Canvas>
    </div>
  );
}
