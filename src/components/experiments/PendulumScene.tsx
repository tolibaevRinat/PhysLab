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
      {/* Pivot point */}
      <mesh position={[0, 0, 0]}>
        <sphereGeometry args={[0.06, 16, 16]} />
        <meshStandardMaterial color="#8B8B9E" />
      </mesh>

      {/* String */}
      <mesh position={[0, -length / 2, 0]}>
        <cylinderGeometry args={[0.015, 0.015, length, 8]} />
        <meshStandardMaterial color="#FFFFFF" />
      </mesh>

      {/* Weight */}
      <mesh position={[0, -length, 0]}>
        <sphereGeometry args={[0.12, 32, 32]} />
        <meshStandardMaterial color="#6C63FF" metalness={0.3} roughness={0.4} />
      </mesh>
    </group>
  );
}

function Ground() {
  return (
    <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.5, 0]}>
      <planeGeometry args={[6, 6]} />
      <meshStandardMaterial color="#13131A" />
    </mesh>
  );
}

interface PendulumSceneProps {
  length: number;
  initialAngle: number;
  isPlaying: boolean;
}

export function PendulumScene({
  length,
  initialAngle,
  isPlaying,
}: PendulumSceneProps) {
  return (
    <Canvas
      camera={{ position: [0, 1.5, 4], fov: 50 }}
      style={{ flex: 1 }}
    >
      <ambientLight intensity={0.4} />
      <pointLight position={[5, 5, 5]} intensity={1} />
      <pointLight position={[-3, 3, -3]} intensity={0.3} color="#00D4FF" />
      <Pendulum
        length={length}
        initialAngle={initialAngle}
        isPlaying={isPlaying}
      />
      <Ground />
      <OrbitControls enablePan={false} />
    </Canvas>
  );
}
