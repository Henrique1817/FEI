"use client";

import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

type CarModelProps = {
  scrollFactor: number;
};

export function CarModel({ scrollFactor }: CarModelProps) {
  const group = useRef<THREE.Group>(null);

  useFrame(({ clock, mouse }) => {
    if (!group.current) return;

    const t = clock.elapsedTime;
    group.current.position.y = Math.sin(t * 0.8) * 0.08;
    group.current.rotation.y = t * 0.12 + mouse.x * 0.18 + scrollFactor * 0.2;
    group.current.rotation.x = mouse.y * 0.08;
  });

  return (
    <group ref={group} scale={1.2}>
      <mesh position={[0, 0, 0]}>
        <boxGeometry args={[2.4, 0.5, 1]} />
        <meshStandardMaterial color="#d7e8ff" metalness={0.5} roughness={0.25} />
      </mesh>
      <mesh position={[-0.3, 0.38, 0]}>
        <boxGeometry args={[1.2, 0.3, 0.85]} />
        <meshStandardMaterial color="#5ea2ff" metalness={0.7} roughness={0.2} />
      </mesh>
      <mesh position={[1, -0.35, 0.55]}>
        <cylinderGeometry args={[0.22, 0.22, 0.3, 32]} />
        <meshStandardMaterial color="#0d0f15" />
      </mesh>
      <mesh position={[-1, -0.35, 0.55]}>
        <cylinderGeometry args={[0.22, 0.22, 0.3, 32]} />
        <meshStandardMaterial color="#0d0f15" />
      </mesh>
      <mesh position={[1, -0.35, -0.55]}>
        <cylinderGeometry args={[0.22, 0.22, 0.3, 32]} />
        <meshStandardMaterial color="#0d0f15" />
      </mesh>
      <mesh position={[-1, -0.35, -0.55]}>
        <cylinderGeometry args={[0.22, 0.22, 0.3, 32]} />
        <meshStandardMaterial color="#0d0f15" />
      </mesh>
    </group>
  );
}
