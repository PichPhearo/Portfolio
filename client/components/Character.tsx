import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import {
  Float,
  MeshDistortMaterial,
  Center,
  Text,
  Sparkles,
} from "@react-three/drei";
import * as THREE from "three";

interface CharacterProps {
  position: [number, number, number];
  started: boolean;
  scale?: number;
  hideGreeting?: boolean;
}

export function Character({
  position,
  started,
  scale = 0.8,
  hideGreeting = false,
}: CharacterProps) {
  const bodyRef = useRef<THREE.Group>(null);
  const headRef = useRef<THREE.Mesh>(null);
  const leftArmRef = useRef<THREE.Mesh>(null);
  const rightArmRef = useRef<THREE.Mesh>(null);

  // Idle animation: breathing and slight swaying
  useFrame((state) => {
    const time = state.clock.getElapsedTime();
    if (!bodyRef.current || !headRef.current) return;

    // Subtle breathing: scale body slightly
    const breathingScale = 1 + Math.sin(time * 2) * 0.02;
    bodyRef.current.scale.y = THREE.MathUtils.lerp(
      bodyRef.current.scale.y,
      breathingScale,
      0.1,
    );

    // Swaying: rotate body slightly
    bodyRef.current.rotation.z = Math.sin(time) * 0.05;

    // Head bobbing
    headRef.current.position.y = 1.3 + Math.sin(time * 2.5) * 0.03;
    headRef.current.rotation.y = Math.sin(time * 0.5) * 0.1;

    // Arms movement
    if (leftArmRef.current && rightArmRef.current) {
      leftArmRef.current.rotation.x = Math.sin(time * 1.5) * 0.1;
      rightArmRef.current.rotation.x = Math.sin(time * 1.5) * -0.1;
    }
  });

  return (
    <group position={position} scale={scale}>
      <Float speed={1.5} rotationIntensity={0.5} floatIntensity={0.5}>
        <group ref={bodyRef}>
          {/* Main Body (Hoodie) */}
          <mesh castShadow position={[0, 0.6, 0]}>
            <capsuleGeometry args={[0.35, 0.7, 10, 20]} />
            <MeshDistortMaterial
              color="#1a1a1a"
              distort={0.1}
              speed={2}
              roughness={0.1}
              metalness={0.9}
            />
          </mesh>

          {/* Head */}
          <mesh ref={headRef} castShadow position={[0, 1.3, 0]}>
            <sphereGeometry args={[0.2, 32, 32]} />
            <meshStandardMaterial
              color="#e2e8f0"
              roughness={0.1}
              metalness={0.8}
            />
            {/* Visor/Glasses */}
            <mesh position={[0, 0, 0.15]}>
              <boxGeometry args={[0.3, 0.1, 0.1]} />
              <meshStandardMaterial
                color="#3b82f6"
                emissive="#3b82f6"
                emissiveIntensity={2}
              />
            </mesh>
          </mesh>

          {/* Left Arm */}
          <mesh
            ref={leftArmRef}
            castShadow
            position={[-0.45, 0.8, 0]}
            rotation={[0, 0, 0.2]}
          >
            <capsuleGeometry args={[0.08, 0.4, 4, 16]} />
            <meshStandardMaterial color="#222" metalness={0.5} />
          </mesh>

          {/* Right Arm */}
          <mesh
            ref={rightArmRef}
            castShadow
            position={[0.45, 0.8, 0]}
            rotation={[0, 0, -0.2]}
          >
            <capsuleGeometry args={[0.08, 0.4, 4, 16]} />
            <meshStandardMaterial color="#222" metalness={0.5} />
          </mesh>

          {/* Glowing Aura / Sparkles */}
          <Sparkles
            count={50}
            scale={2}
            size={2}
            speed={0.4}
            opacity={0.5}
            color="#3b82f6"
          />
        </group>
      </Float>

      {/* 3D Greeting and Name */}
      {started && !hideGreeting && (
        <>
          <Float
            speed={2}
            rotationIntensity={0.2}
            floatIntensity={0.8}
            position={[0, 1.7, 0]}
          >
            <Text
              fontSize={0.22}
              maxWidth={2}
              lineHeight={1}
              textAlign="center"
              font="https://fonts.gstatic.com/s/inter/v12/UcCO3FwrK3iLTeHuS_fvQtMwCp50KnMw2boKoduKmMEVuLyfAZ9hjp-Ek-_EeA.woff"
              anchorX="center"
              anchorY="bottom"
            >
              Welcome to my portfolio
              <meshStandardMaterial
                color="#ffffff"
                emissive="#3b82f6"
                emissiveIntensity={0.5}
              />
            </Text>
          </Float>

          <Float
            speed={1}
            rotationIntensity={0.1}
            floatIntensity={0.2}
            position={[0, -0.4, 0]}
          >
            <Center bottom>
              <Text
                fontSize={0.25}
                font="https://fonts.gstatic.com/s/inter/v12/UcCO3FwrK3iLTeHuS_fvQtMwCp50KnMw2boKoduKmMEVuLyfAZ9hjp-Ek-_EeA.woff"
                anchorX="center"
                anchorY="middle"
                letterSpacing={0.2}
              >
                <meshStandardMaterial
                  color="#ffffff"
                  emissive="#8b5cf6"
                  emissiveIntensity={2}
                />
              </Text>
            </Center>
          </Float>
        </>
      )}
    </group>
  );
}
