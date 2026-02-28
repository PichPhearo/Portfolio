import { useRef, useMemo, useState, Suspense, useEffect } from "react";
import { useFrame } from "@react-three/fiber";
import {
  Float,
  Text,
  MeshDistortMaterial,
  Image,
  useCursor,
  Center,
} from "@react-three/drei";
import * as THREE from "three";

interface FloatingLogoProps {
  name: string;
  color: string;
  position: [number, number, number];
}

export function FloatingLogo({ name, color, position }: FloatingLogoProps) {
  const meshRef = useRef<THREE.Mesh>(null);
  const [hovered, setHovered] = useState(false);
  useCursor(hovered);

  // Logo mapping for Simple Icons
  const logoUrl = useMemo(() => {
    const slugMap: Record<string, string> = {
      JS: "javascript",
      HTML: "html5",
      CSS: "css",
      React: "react",
      PHP: "php",
      Laravel: "laravel",
      Python: "python",
    };
    const slug = slugMap[name] || name.toLowerCase();
    // Use official CDN
    return `https://cdn.simpleicons.org/${slug}/${color.replace("#", "")}`;
  }, [name, color]);

  const [imageState, setImageState] = useState<"loading" | "loaded" | "error">(
    "loading",
  );

  useEffect(() => {
    const img = new window.Image();
    img.src = logoUrl;
    img.onload = () => setImageState("loaded");
    img.onerror = () => {
      console.warn(
        `Could not load logo: ${name} from ${logoUrl}, using fallback.`,
      );
      setImageState("error");
    };
  }, [logoUrl, name]);

  useFrame(() => {
    if (!meshRef.current) return;

    // Scale on hover
    const targetScale = hovered ? 1.2 : 1;
    meshRef.current.scale.x = THREE.MathUtils.lerp(
      meshRef.current.scale.x,
      targetScale,
      0.1,
    );
    meshRef.current.scale.y = THREE.MathUtils.lerp(
      meshRef.current.scale.y,
      targetScale,
      0.1,
    );
    meshRef.current.scale.z = THREE.MathUtils.lerp(
      meshRef.current.scale.z,
      targetScale,
      0.1,
    );

    // Rotation logic
    meshRef.current.rotation.y += 0.01;
  });

  return (
    <Float
      speed={2}
      rotationIntensity={1}
      floatIntensity={1}
      position={position}
    >
      <group
        onPointerOver={() => setHovered(true)}
        onPointerOut={() => setHovered(false)}
      >
        <mesh ref={meshRef}>
          <boxGeometry args={[0.5, 0.5, 0.1]} />
          <meshStandardMaterial
            color={color}
            emissive={color}
            emissiveIntensity={hovered ? 2 : 0.5}
            metalness={0.8}
            roughness={0.2}
            transparent
            opacity={0.8}
          />
          {imageState === "loaded" && (
            <Suspense fallback={null}>
              <Image
                url={logoUrl}
                position={[0, 0, 0.06]}
                scale={0.4}
                transparent
              />
            </Suspense>
          )}
          {imageState === "error" && (
            <mesh position={[0, 0, 0.06]}>
              <planeGeometry args={[0.4, 0.4]} />
              <meshBasicMaterial color={color} transparent opacity={0.5} />
            </mesh>
          )}
        </mesh>

        <Center position={[0, -0.5, 0]}>
          <Text
            fontSize={0.15}
            color="#ffffff"
            anchorX="center"
            anchorY="middle"
            font="https://fonts.gstatic.com/s/inter/v12/UcCO3FwrK3iLTeHuS_fvQtMwCp50KnMw2boKoduKmMEVuLyfAZ9hjp-Ek-_EeA.woff"
          >
            {name}
          </Text>
        </Center>
      </group>
    </Float>
  );
}
