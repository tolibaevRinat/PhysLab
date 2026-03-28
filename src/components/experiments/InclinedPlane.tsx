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
  const blockSize = 0.25;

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
      {/* Inclined plane */}
      <group
        rotation={[0, 0, -angleRad]}
        position={[0, Math.sin(angleRad) * planeLength / 2, 0]}
      >
        {/* Surface */}
        <mesh>
          <boxGeometry args={[planeLength, 0.08, planeWidth]} />
          <meshStandardMaterial color="#1E1E2E" />
        </mesh>

        {/* Block */}
        <mesh ref={blockRef} position={[-planeLength / 2 + blockSize / 2, blockSize / 2, 0]}>
          <boxGeometry args={[blockSize, blockSize, blockSize]} />
          <meshStandardMaterial
            color="#6C63FF"
            metalness={0.2}
            roughness={0.5}
          />
        </mesh>
      </group>

      {/* Ground */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.5, 0]}>
        <planeGeometry args={[6, 6]} />
        <meshStandardMaterial color="#13131A" />
      </mesh>
    </group>
  );
}

interface InclinedPlaneSceneProps {
  angle: number;
  friction: number;
  isPlaying: boolean;
}

export function InclinedPlaneScene({
  angle,
  friction,
  isPlaying,
}: InclinedPlaneSceneProps) {
  return (
    <Canvas
      camera={{ position: [2, 2.5, 4], fov: 50 }}
      style={{ flex: 1 }}
    >
      <ambientLight intensity={0.4} />
      <pointLight position={[5, 5, 5]} intensity={1} />
      <pointLight position={[-3, 3, -3]} intensity={0.3} color="#00D4FF" />
      <Simulation angle={angle} friction={friction} isPlaying={isPlaying} />
      <OrbitControls enablePan={false} />
    </Canvas>
  );
}
