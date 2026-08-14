"use client";

import { useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { RoundedBox } from "@react-three/drei";
import * as THREE from "three";

interface SceneProps {
  // Shared GSAP ScrollTrigger progress (0–1) across the whole horizontal
  // project sequence — used to derive this panel's own local 0–1 progress
  // for a subtle scroll-linked camera move. Optional: the scene still works
  // (pointer-reactive only) without it.
  progressRef?: { current: number };
  index?: number;
  total?: number;
}

function Phone({ progressRef, index = 0, total = 1 }: SceneProps) {
  const ref = useRef<THREE.Group>(null);

  useFrame((state) => {
    const mesh = ref.current;
    if (!mesh) return;

    let local = 0;
    if (progressRef && total > 0) {
      local = THREE.MathUtils.clamp(
        (progressRef.current - index / total) * total,
        0,
        1
      );
    }

    const targetRotY = state.pointer.x * 0.4 + 0.3 + local * 0.5;
    const targetRotX = state.pointer.y * 0.2;

    mesh.rotation.y = THREE.MathUtils.lerp(mesh.rotation.y, targetRotY, 0.04);
    mesh.rotation.x = THREE.MathUtils.lerp(mesh.rotation.x, targetRotX, 0.04);
    mesh.position.y = THREE.MathUtils.lerp(
      mesh.position.y,
      -0.08 + local * 0.16,
      0.04
    );
  });

  return (
    <group ref={ref}>
      <RoundedBox args={[1.4, 2.9, 0.15]} radius={0.18} smoothness={6}>
        <meshStandardMaterial color="#0f0f0d" metalness={0.6} roughness={0.25} />
      </RoundedBox>
      <mesh position={[0, 0, 0.076]}>
        <planeGeometry args={[1.22, 2.66]} />
        <meshStandardMaterial
          color="#d9ff3f"
          emissive="#d9ff3f"
          emissiveIntensity={0.35}
          toneMapped={false}
        />
      </mesh>
    </group>
  );
}

export default function IphoneMockupScene({
  progressRef,
  index,
  total,
}: SceneProps) {
  return (
    <Canvas dpr={[1, 1.5]} camera={{ position: [0.4, 0.15, 4.6], fov: 32 }}>
      <ambientLight intensity={0.6} />
      <pointLight position={[3, 3, 4]} intensity={1.4} color="#d9ff3f" />
      <pointLight position={[-3, -2, -3]} intensity={0.5} color="#ffffff" />
      <Phone progressRef={progressRef} index={index} total={total} />
    </Canvas>
  );
}
