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
    return new THREE.TubeGeometry(curve, 200, 0.022, 8, false);
  }, [height]);

  return (
    <mesh geometry={geometry}>
      <meshStandardMaterial
        color="#00C6FF"
        metalness={0.85}
        roughness={0.1}
        emissive="#0080FF"
        emissiveIntensity={0.15}
      />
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
        <boxGeometry args={[1.2, 0.1, 0.4]} />
        <meshStandardMaterial color="#FF7A3D" metalness={0.7} roughness={0.2} />
      </mesh>

      {/* Attachment peg */}
      <mesh position={[0, 2.02, 0]}>
        <cylinderGeometry args={[0.04, 0.04, 0.1, 12]} />
        <meshStandardMaterial color="#FFFFFF" metalness={0.9} roughness={0.1} />
      </mesh>

      {/* Spring */}
      <group ref={springGroupRef} position={[0, 2, 0]}>
        <SpringCoil height={restHeight} />
      </group>

      {/* Weight */}
      <mesh ref={weightRef} position={[0, 2 - restHeight - 0.15, 0]}>
        <sphereGeometry args={[0.18, 32, 32]} />
        <meshStandardMaterial
          color="#FFD60A"
          metalness={0.5}
          roughness={0.2}
          emissive="#FF8800"
          emissiveIntensity={0.3}
        />
      </mesh>

      {/* Ground */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.5, 0]}>
        <planeGeometry args={[8, 8]} />
        <meshStandardMaterial color="#0D0D20" metalness={0.1} roughness={0.9} />
      </mesh>
    </group>
  );
}

interface SpringSceneProps {
  stiffness: number;
  mass: number;
  isPlaying: boolean;
}

export function SpringScene({ stiffness, mass, isPlaying }: SpringSceneProps) {
  return (
    <Canvas camera={{ position: [0, 1.5, 3.5], fov: 50 }} style={{ flex: 1 }}>
      <ambientLight intensity={0.7} />
      <pointLight position={[5, 5, 5]} intensity={2} color="#FFFFFF" />
      <pointLight position={[-4, 4, 2]} intensity={1.5} color="#00C6FF" />
      <pointLight position={[2, -1, 3]} intensity={0.8} color="#FFD60A" />
      <Simulation stiffness={stiffness} mass={mass} isPlaying={isPlaying} />
      <OrbitControls enablePan={false} />
    </Canvas>
  );
}
