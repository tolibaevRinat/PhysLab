import { useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber/native";
import { OrbitControls } from "@react-three/drei/native";
import * as THREE from "three";
import { GRAVITY } from "@/constants/physics";

interface InclinedPlaneSimProps {
  angle: number;
  friction: number;
  isPlaying: boolean;
}

function Simulation({ angle, friction, isPlaying }: InclinedPlaneSimProps) {
  const blockRef = useRef<THREE.Mesh>(null);
  const timeRef = useRef(0);
  const angleRad = (angle * Math.PI) / 180;

  const planeLength = 3;
  const planeWidth = 1.5;
  const blockSize = 0.28;

  const acceleration =
    GRAVITY * (Math.sin(angleRad) - friction * Math.cos(angleRad));

  useFrame((_, delta) => {
    if (!blockRef.current) return;

    if (isPlaying && acceleration > 0) {
      timeRef.current += delta;
      const distance = 0.5 * acceleration * timeRef.current * timeRef.current;
      const maxDist = planeLength - blockSize;
      const clampedDist = Math.min(distance, maxDist);

      blockRef.current.position.x = -planeLength / 2 + blockSize / 2 + clampedDist;
      blockRef.current.position.y = blockSize / 2;
    } else if (!isPlaying) {
      timeRef.current = 0;
      blockRef.current.position.x = -planeLength / 2 + blockSize / 2;
      blockRef.current.position.y = blockSize / 2;
    }
  });

  return (
    <group>
      <group
        rotation={[0, 0, -angleRad]}
        position={[0, Math.sin(angleRad) * planeLength / 2, 0]}
      >
        {/* Surface */}
        <mesh>
          <boxGeometry args={[planeLength, 0.1, planeWidth]} />
          <meshStandardMaterial
            color="#1A3A6A"
            metalness={0.3}
            roughness={0.6}
            emissive="#0A1A40"
            emissiveIntensity={0.4}
          />
        </mesh>

        {/* Surface edge highlight */}
        <mesh position={[0, 0.06, 0]}>
          <boxGeometry args={[planeLength, 0.01, planeWidth + 0.02]} />
          <meshStandardMaterial
            color="#00C6FF"
            emissive="#00C6FF"
            emissiveIntensity={0.6}
          />
        </mesh>

        {/* Block */}
        <mesh
          ref={blockRef}
          position={[-planeLength / 2 + blockSize / 2, blockSize / 2, 0]}
        >
          <boxGeometry args={[blockSize, blockSize, blockSize]} />
          <meshStandardMaterial
            color="#FF4D6A"
            metalness={0.4}
            roughness={0.3}
            emissive="#CC0030"
            emissiveIntensity={0.25}
          />
        </mesh>
      </group>

      {/* Ground */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.5, 0]}>
        <planeGeometry args={[8, 8]} />
        <meshStandardMaterial color="#0D0D20" metalness={0.1} roughness={0.9} />
      </mesh>

      {/* Base support triangle */}
      <mesh position={[1.2, -0.2, 0]}>
        <cylinderGeometry args={[0.04, 0.04, 0.6, 8]} />
        <meshStandardMaterial color="#FF7A3D" metalness={0.6} roughness={0.3} />
      </mesh>
    </group>
  );
}

interface InclinedPlaneSceneProps {
  angle: number;
  friction: number;
  isPlaying: boolean;
}

export function InclinedPlaneScene({ angle, friction, isPlaying }: InclinedPlaneSceneProps) {
  return (
    <Canvas camera={{ position: [2, 2.5, 4], fov: 50 }} style={{ flex: 1 }}>
      <ambientLight intensity={0.7} />
      <pointLight position={[5, 5, 5]} intensity={2} color="#FFFFFF" />
      <pointLight position={[-4, 4, 2]} intensity={1.5} color="#FF4D6A" />
      <pointLight position={[2, -1, 3]} intensity={0.8} color="#00C6FF" />
      <Simulation angle={angle} friction={friction} isPlaying={isPlaying} />
      <OrbitControls enablePan={false} />
    </Canvas>
  );
}
