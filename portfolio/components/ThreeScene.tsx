"use client";

import { Canvas } from "@react-three/fiber";
import { Float, OrbitControls } from "@react-three/drei";

function Sphere() {
  return (
    <Float speed={2}>
      <mesh>
        <sphereGeometry args={[1.5, 100, 100]} />
        <meshStandardMaterial wireframe color="cyan" />
      </mesh>
    </Float>
  );
}

export default function ThreeScene() {
  return (
    <Canvas style={{ height: "500px" }}>
      <ambientLight intensity={1} />
      <directionalLight position={[2, 2, 5]} />

      <Sphere />

      <OrbitControls enableZoom={false} />
    </Canvas>
  );
}