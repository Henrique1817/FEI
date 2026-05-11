"use client";

import { useMemo, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import * as THREE from "three";

function NebulaField() {
  const pointsRef = useRef<THREE.Points>(null);
  const particles = useMemo(() => {
    const arr = new Float32Array(1200);
    for (let i = 0; i < 1200; i += 3) {
      arr[i] = (Math.random() - 0.5) * 10;
      arr[i + 1] = (Math.random() - 0.5) * 6;
      arr[i + 2] = (Math.random() - 0.5) * 6;
    }
    return arr;
  }, []);

  useFrame(({ clock, mouse }) => {
    if (!pointsRef.current) return;
    pointsRef.current.rotation.y = clock.elapsedTime * 0.04 + mouse.x * 0.25;
    pointsRef.current.rotation.x = mouse.y * 0.12;
  });

  return (
    <points ref={pointsRef}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" count={particles.length / 3} array={particles} itemSize={3} />
      </bufferGeometry>
      <pointsMaterial size={0.03} color="#7db3ff" transparent opacity={0.8} sizeAttenuation />
    </points>
  );
}

export function ProjectsScene() {
  return (
    <div className="absolute inset-0">
      <Canvas camera={{ position: [0, 0, 5], fov: 46 }}>
        <ambientLight intensity={0.35} />
        <pointLight position={[2, 2, 3]} intensity={20} color="#4f8dff" />
        <NebulaField />
      </Canvas>
    </div>
  );
}
