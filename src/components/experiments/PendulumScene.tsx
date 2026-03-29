import { useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber/native";
import { OrbitControls } from "@react-three/drei/native";
import * as THREE from "three";
import { GRAVITY } from "@/constants/physics";

interface PendulumProps {
  length: number;
  initialAngle: number;
  isPlaying: boolean;
}

function Pendulum({ length, initialAngle, isPlaying }: PendulumProps) {
  const groupRef = useRef<THREE.Group>(null);
  const timeRef = useRef(0);
  const angleRad = (initialAngle * Math.PI) / 180;

  useFrame((_, delta) => {
    if (!groupRef.current) return;

    if (isPlaying) {
      timeRef.current += delta;
      const omega = Math.sqrt(GRAVITY / length);
      const theta = angleRad * Math.cos(omega * timeRef.current);
      groupRef.current.rotation.z = theta;
    } else {
      timeRef.current = 0;
      groupRef.current.rotation.z = angleRad;
    }
  });

  return (
    <group ref={groupRef} position={[0, 2, 0]}>
      {/* Support beam */}
      <mesh position={[0, 0.05, 0]}>
        <boxGeometry args={[0.5, 0.08, 0.08]} />
        <meshStandardMaterial color="#FF7A3D" metalness={0.7} roughness={0.2} />
      </mesh>

      {/* Pivot */}
      <mesh position={[0, 0, 0]}>
        <sphereGeometry args={[0.06, 16, 16]} />
        <meshStandardMaterial color="#FFFFFF" metalness={0.9} roughness={0.1} />
      </mesh>

      {/* String */}
      <mesh position={[0, -length / 2, 0]}>
        <cylinderGeometry args={[0.012, 0.012, length, 8]} />
        <meshStandardMaterial color="#00D4FF" emissive="#00D4FF" emissiveIntensity={0.3} />
      </mesh>

      {/* Weight */}
      <mesh position={[0, -length, 0]}>
        <sphereGeometry args={[0.14, 32, 32]} />
        <meshStandardMaterial
          color="#FF7A3D"
          metalness={0.5}
          roughness={0.2}
          emissive="#FF3000"
          emissiveIntensity={0.25}
        />
      </mesh>
    </group>
  );
}

function Ground() {
  return (
    <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.5, 0]}>
      <planeGeometry args={[8, 8]} />
      <meshStandardMaterial color="#0D0D20" metalness={0.1} roughness={0.9} />
    </mesh>
  );
}

interface PendulumSceneProps {
  length: number;
  initialAngle: number;
  isPlaying: boolean;
}

export function PendulumScene({ length, initialAngle, isPlaying }: PendulumSceneProps) {
  return (
    <Canvas camera={{ position: [0, 1.5, 4], fov: 50 }} style={{ flex: 1 }}>
      <ambientLight intensity={0.7} />
      <pointLight position={[5, 5, 5]} intensity={2} color="#FFFFFF" />
      <pointLight position={[-4, 4, 2]} intensity={1.5} color="#FF7A3D" />
      <pointLight position={[0, -1, 3]} intensity={0.8} color="#00D4FF" />
      <Pendulum length={length} initialAngle={initialAngle} isPlaying={isPlaying} />
      <Ground />
      <OrbitControls enablePan={false} />
    </Canvas>
  );
}
