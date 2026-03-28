import { useRef, useMemo } from "react";
import { Canvas, useFrame } from "@react-three/fiber/native";
import { OrbitControls } from "@react-three/drei/native";
import * as THREE from "three";
import { SPRING_PARAMS } from "@/constants/physics";

interface SpringSimProps {
  stiffness: number;
  mass: number;
  isPlaying: boolean;
}

function createHelixPoints(
  coils: number,
  radius: number,
  height: number
): THREE.Vector3[] {
  const points: THREE.Vector3[] = [];
  const totalPoints = coils * 32;
  for (let i = 0; i <= totalPoints; i++) {
    const t = i / totalPoints;
    const angle = t * coils * Math.PI * 2;
    points.push(
      new THREE.Vector3(
        Math.cos(angle) * radius,
        -t * height,
        Math.sin(angle) * radius
      )
    );
  }
  return points;
}

function SpringCoil({ height }: { height: number }) {
  const geometry = useMemo(() => {
    const points = createHelixPoints(8, 0.15, height);
    const curve = new THREE.CatmullRomCurve3(points);
    return new THREE.TubeGeometry(curve, 200, 0.02, 8, false);
  }, [height]);

  return (
    <mesh geometry={geometry}>
      <meshStandardMaterial color="#8B8B9E" metalness={0.6} roughness={0.3} />
    </mesh>
  );
}

function Simulation({ stiffness, mass, isPlaying }: SpringSimProps) {
  const weightRef = useRef<THREE.Mesh>(null);
  const springGroupRef = useRef<THREE.Group>(null);
  const timeRef = useRef(0);

  const restHeight = 1.5;
  const amplitude = SPRING_PARAMS.amplitude;

  useFrame((_, delta) => {
    if (!weightRef.current || !springGroupRef.current) return;

    if (isPlaying) {
      timeRef.current += delta;
      const omega = Math.sqrt(stiffness / mass);
      const displacement = amplitude * Math.cos(omega * timeRef.current);

      const currentHeight = restHeight + displacement * 0.5;
      weightRef.current.position.y = 2 - currentHeight - 0.15;

      // Scale spring to match weight position
      const scale = currentHeight / restHeight;
      springGroupRef.current.scale.y = scale;
    } else {
      timeRef.current = 0;
      weightRef.current.position.y = 2 - restHeight - 0.15;
      springGroupRef.current.scale.y = 1;
    }
  });

  return (
    <group position={[0, 0, 0]}>
      {/* Support bar */}
      <mesh position={[0, 2.1, 0]}>
        <boxGeometry args={[1, 0.08, 0.4]} />
        <meshStandardMaterial color="#1E1E2E" />
      </mesh>

      {/* Spring */}
      <group ref={springGroupRef} position={[0, 2, 0]}>
        <SpringCoil height={restHeight} />
      </group>

      {/* Weight */}
      <mesh ref={weightRef} position={[0, 2 - restHeight - 0.15, 0]}>
        <sphereGeometry args={[0.15, 32, 32]} />
        <meshStandardMaterial color="#6C63FF" metalness={0.3} roughness={0.4} />
      </mesh>

      {/* Ground */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.5, 0]}>
        <planeGeometry args={[6, 6]} />
        <meshStandardMaterial color="#13131A" />
      </mesh>
    </group>
  );
}

interface SpringSceneProps {
  stiffness: number;
  mass: number;
  isPlaying: boolean;
}

export function SpringScene({
  stiffness,
  mass,
  isPlaying,
}: SpringSceneProps) {
  return (
    <Canvas
      camera={{ position: [0, 1.5, 3.5], fov: 50 }}
      style={{ flex: 1 }}
    >
      <ambientLight intensity={0.4} />
      <pointLight position={[5, 5, 5]} intensity={1} />
      <pointLight position={[-3, 3, -3]} intensity={0.3} color="#00D4FF" />
      <Simulation stiffness={stiffness} mass={mass} isPlaying={isPlaying} />
      <OrbitControls enablePan={false} />
    </Canvas>
  );
}
