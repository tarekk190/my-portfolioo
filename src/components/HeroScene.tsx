"use client";

import { useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { MeshDistortMaterial, Sparkles } from "@react-three/drei";
import * as THREE from "three";
import { useIsMobile } from "@/lib/useIsMobile";

function DistortedBlob({ segments }: { segments: number }) {
  const meshRef = useRef<THREE.Mesh>(null);

  useFrame((state) => {
    const mesh = meshRef.current;
    if (!mesh) return;
    const { pointer, clock } = state;
    mesh.rotation.y = THREE.MathUtils.lerp(mesh.rotation.y, pointer.x * 0.6, 0.03);
    mesh.rotation.x = THREE.MathUtils.lerp(mesh.rotation.x, pointer.y * 0.4, 0.03);
    mesh.position.y = Math.sin(clock.elapsedTime * 0.4) * 0.15;
  });

  return (
    <mesh ref={meshRef}>
      <icosahedronGeometry args={[1.6, segments]} />
      <MeshDistortMaterial
        color="#d9ff3f"
        roughness={0.2}
        metalness={0.25}
        distort={0.45}
        speed={1.6}
        wireframe
      />
    </mesh>
  );
}

export default function HeroScene({
  intensity = "full",
}: {
  intensity?: "full" | "low";
}) {
  const isMobile = useIsMobile();
  const low = intensity === "low";

  return (
    <Canvas
      dpr={isMobile ? [1, 1] : [1, 1.6]}
      camera={{ position: [0, 0, 5], fov: 45 }}
      gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
    >
      <ambientLight intensity={0.6} />
      <pointLight position={[5, 5, 5]} intensity={1.4} color="#d9ff3f" />
      <DistortedBlob segments={isMobile ? 10 : low ? 14 : 22} />
      {!isMobile && (
        <Sparkles
          count={low ? 30 : 70}
          scale={6.5}
          size={2}
          speed={0.3}
          color="#d9ff3f"
          opacity={low ? 0.3 : 0.5}
        />
      )}
    </Canvas>
  );
}
