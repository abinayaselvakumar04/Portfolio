"use client";

import { Canvas, useFrame } from "@react-three/fiber";
import { Points, PointMaterial } from "@react-three/drei";
import { useRef, useMemo } from "react";
import * as THREE from "three";

function ParticleField({ count = 3000 }) {
  const ref = useRef<THREE.Points>(null!);
  const positions = useMemo(() => {
    const arr = new Float32Array(count * 3);
    for (let i = 0; i < count * 3; i++) {
      arr[i] = (Math.random() - 0.5) * 20;
    }
    return arr;
  }, [count]);

  useFrame((state, delta) => {
    if (!ref.current) return;
    ref.current.rotation.y += delta * 0.05;
    ref.current.rotation.x += delta * 0.01;
    const { x, y } = state.pointer;
    ref.current.rotation.x += (y * 0.2 - ref.current.rotation.x) * 0.01;
    ref.current.rotation.y += (x * 0.2 - ref.current.rotation.y) * 0.01;
  });

  return (
    <Points ref={ref} positions={positions} stride={3} frustumCulled>
      <PointMaterial transparent color="#00d4ff" size={0.02} sizeAttenuation depthWrite={false} />
    </Points>
  );
}

// The 3D Turtle
export function Turtle({ position = [0, 0, 0] }: { position?: [number, number, number] }) {
  const groupRef = useRef<THREE.Group>(null!);

  useFrame((state) => {
    if (!groupRef.current) return;
    const time = state.clock.getElapsedTime();
    // Make it swim in a small circle
    groupRef.current.position.x = position[0] + Math.cos(time * 1.5) * 0.8;
    groupRef.current.position.z = position[2] + Math.sin(time * 1.5) * 0.8;
    groupRef.current.position.y = position[1] + Math.sin(time * 3) * 0.2;
    
    // Rotate to face the direction it's moving
    groupRef.current.rotation.y = -time * 1.5;
  });

  return (
    <group ref={groupRef}>
      {/* Shell */}
      <mesh position={[0, 0.2, 0]}>
        <sphereGeometry args={[0.4, 32, 32]} />
        <meshStandardMaterial color="#2e7d32" roughness={0.2} />
      </mesh>
      {/* Head */}
      <mesh position={[0.5, 0.1, 0]}>
        <sphereGeometry args={[0.2, 32, 32]} />
        <meshStandardMaterial color="#81c784" />
      </mesh>
      {/* Legs */}
      <mesh position={[0.2, -0.1, 0.3]}><sphereGeometry args={[0.1, 16, 16]} /><meshStandardMaterial color="#81c784" /></mesh>
      <mesh position={[0.2, -0.1, -0.3]}><sphereGeometry args={[0.1, 16, 16]} /><meshStandardMaterial color="#81c784" /></mesh>
      <mesh position={[-0.2, -0.1, 0.3]}><sphereGeometry args={[0.1, 16, 16]} /><meshStandardMaterial color="#81c784" /></mesh>
      <mesh position={[-0.2, -0.1, -0.3]}><sphereGeometry args={[0.1, 16, 16]} /><meshStandardMaterial color="#81c784" /></mesh>
    </group>
  );
}

export default function ThreeScene() {
  return (
    <div className="fixed inset-0 -z-10">
      <Canvas camera={{ position: [0, 0, 8], fov: 50 }} dpr={[1, 2]} gl={{ antialias: true, alpha: true }}>
        <ambientLight intensity={1.5} />
        <pointLight position={[10, 10, 10]} intensity={2} color="#00d4ff" />
        
        <ParticleField />
        
        {/* Render the Turtle on the left side of the screen */}
        <Turtle position={[-3, 0, 0]} />
      </Canvas>
    </div>
  );
}