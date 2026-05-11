"use client";

import { useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

const vertexShader = `
varying vec2 vUv;
uniform float uTime;
uniform float uScroll;

void main() {
  vUv = uv;
  vec3 p = position;
  p.z += sin((p.x * 2.0) + uTime * 0.8) * 0.22;
  p.y += cos((p.y * 2.3) + uTime * 0.6 + uScroll) * 0.16;
  gl_Position = projectionMatrix * modelViewMatrix * vec4(p, 1.0);
}
`;

const fragmentShader = `
varying vec2 vUv;
uniform float uTime;
uniform float uScroll;

float noise(vec2 p) {
  return sin(p.x) * sin(p.y);
}

void main() {
  float n = noise((vUv * 8.0) + vec2(uTime * 0.2, uTime * 0.15 + uScroll * 0.4));
  float alpha = smoothstep(0.0, 0.9, n + 0.5) * 0.14;
  vec3 color = vec3(0.86, 0.91, 1.0);
  gl_FragColor = vec4(color, alpha);
}
`;

type SmokeFieldProps = {
  scrollFactor: number;
};

export function SmokeField({ scrollFactor }: SmokeFieldProps) {
  const material = useRef<THREE.ShaderMaterial>(null);
  const smokeMesh = useRef<THREE.Mesh>(null);

  const uniforms = useMemo(
    () => ({
      uTime: { value: 0 },
      uScroll: { value: 0 },
    }),
    [],
  );

  useFrame((state) => {
    if (!material.current || !smokeMesh.current) return;
    material.current.uniforms.uTime.value = state.clock.elapsedTime;
    material.current.uniforms.uScroll.value = scrollFactor;
    smokeMesh.current.rotation.z = scrollFactor * 0.18;
  });

  return (
    <mesh ref={smokeMesh} position={[0, 0, -2]} rotation={[-0.2, 0.2, 0]}>
      <planeGeometry args={[12, 8, 128, 128]} />
      <shaderMaterial
        ref={material}
        transparent
        depthWrite={false}
        blending={THREE.AdditiveBlending}
        uniforms={uniforms}
        vertexShader={vertexShader}
        fragmentShader={fragmentShader}
      />
    </mesh>
  );
}
