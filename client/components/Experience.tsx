import { useRef, useMemo, useState, useEffect } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import {
  Float,
  Stars,
  Text,
  MeshDistortMaterial,
  PerspectiveCamera,
  Environment,
  useCursor,
  Center,
} from "@react-three/drei";
import * as THREE from "three";
import { FloatingLogo } from "./FloatingLogo";
import { Character } from "./Character";
import { OrbitalAnimation } from "./OrbitalAnimation";
import { useIsMobile } from "@/hooks/use-mobile";
import { Planet, OrbitLine } from "./SpaceElements";

interface ExperienceProps {
  started: boolean;
}

export function Experience({ started }: ExperienceProps) {
  const { viewport, mouse } = useThree();
  const groupRef = useRef<THREE.Group>(null);
  const isMobile = useIsMobile();
  const [scrollOffset, setScrollOffset] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      const offset = window.scrollY / window.innerHeight;
      setScrollOffset(Math.max(0, offset)); // No upper clamp — track full page
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Derived: how far into the "about" zone — robot exits here (around 0.5-1.0 vh)
  const aboutProgress = Math.max(0, Math.min(1, (scrollOffset - 0.4) / 0.4));
  // Derived: how far into the "skills" zone — robot returns here (around 1.5+ vh)
  const skillsReturnProgress = Math.max(
    0,
    Math.min(1, (scrollOffset - 1.2) / 0.4),
  );

  // Clamp for the original Home→About camera transitions (0–1 range)
  const scrollClamped = Math.min(1, scrollOffset);

  // Cinematic intro and scroll camera movement
  useFrame((state) => {
    if (started) {
      // Interpolate camera Z (keep robot from getting too small)
      const targetZ_Home = isMobile ? 6 : 4;
      const targetZ_About = isMobile ? 7 : 5;
      const targetZ = THREE.MathUtils.lerp(
        targetZ_Home,
        targetZ_About,
        scrollClamped,
      );
      state.camera.position.z = THREE.MathUtils.lerp(
        state.camera.position.z,
        targetZ,
        0.05,
      );

      // Interpolate camera X (slight offset for About)
      const targetX = 0;

      // Look at center with mouse sway
      const swayAmount = isMobile ? 0.2 : 0.5;
      state.camera.position.x = THREE.MathUtils.lerp(
        state.camera.position.x,
        targetX + mouse.x * swayAmount,
        0.05,
      );
      state.camera.position.y = THREE.MathUtils.lerp(
        state.camera.position.y,
        mouse.y * swayAmount,
        0.05,
      );
      state.camera.lookAt(0, 0, 0);
    } else {
      // Intro state: camera further back
      state.camera.position.z = isMobile ? 10 : 8;
    }
  });

  const logos = useMemo(() => {
    // Keep all logos within a safe area of the camera view
    const scale = isMobile ? 0.6 : 0.9;
    return [
      {
        name: "React",
        color: "#61DAFB",
        position: [-1.3 * scale, 1.0 * scale, -2.2] as [number, number, number],
      },
      {
        name: "JS",
        color: "#F7DF1E",
        position: [0 * scale, 1.4 * scale, -2.5] as [number, number, number],
      },
      {
        name: "HTML",
        color: "#E34F26",
        position: [1.3 * scale, 0.9 * scale, -2.2] as [number, number, number],
      },
      {
        name: "CSS",
        color: "#1572B6",
        position: [-1.5 * scale, -0.2 * scale, -2.4] as [
          number,
          number,
          number,
        ],
      },
      {
        name: "PHP",
        color: "#777BB4",
        position: [1.5 * scale, -0.6 * scale, -2.4] as [number, number, number],
      },
      {
        name: "Laravel",
        color: "#FF2D20",
        position: [-0.6 * scale, -1.2 * scale, -2.6] as [
          number,
          number,
          number,
        ],
      },
      {
        name: "Python",
        color: "#3776AB",
        position: [0.8 * scale, -1.3 * scale, -2.6] as [number, number, number],
      },
    ];
  }, [isMobile]);

  return (
    <>
      <ambientLight intensity={0.2} />
      <pointLight position={[10, 10, 10]} intensity={1.5} color="#4338ca" />
      <pointLight position={[-10, -10, -10]} intensity={0.5} color="#3b82f6" />
      <spotLight
        position={[0, 5, 5]}
        angle={0.3}
        penumbra={1}
        intensity={2}
        castShadow
        color="#8b5cf6"
      />

      <Stars
        radius={100}
        depth={50}
        count={5000}
        factor={4}
        saturation={0}
        fade
        speed={1}
      />

      {/* Orbital Animation - Central spiral with 6 nodes */}
      <OrbitalAnimation
        position={[0, 0, -3]}
        nodeColors={[
          "#61DAFB", // React - cyan
          "#F7DF1E", // JS - yellow
          "#E34F26", // HTML - orange
          "#1572B6", // CSS - blue
          "#777BB4", // PHP - purple
          "#FF2D20", // Laravel - red
        ]}
        nodeSize={0.12}
        centralColor="#8b5cf6"
        // startDelay: bloom (2.3s) syncs with text completion (1.5s delay + 0.8s duration = 2.3s)
        startDelay={0}
      />

      {/* Welcome Home Logos Group */}
      <group
        ref={groupRef}
        visible={scrollClamped < 0.4}
        scale={1 - scrollClamped * 2} // Fade out scale
        position-y={scrollClamped * 5} // Move up
      >
        {logos.map((logo, index) => (
          <FloatingLogo key={index} {...logo} />
        ))}
      </group>

      {/* Avatar transitions — exits left during About, returns during Skills */}
      <group
        position-x={THREE.MathUtils.lerp(
          THREE.MathUtils.lerp(0, isMobile ? 0 : -1.5, scrollClamped),
          isMobile ? -6 : -8,
          aboutProgress * (1 - skillsReturnProgress),
        )}
        position-y={THREE.MathUtils.lerp(
          THREE.MathUtils.lerp(isMobile ? -1 : -1.2, -1, scrollClamped),
          -1,
          aboutProgress,
        )}
      >
        <Character
          position={[0, 0, 0]}
          started={started}
          scale={isMobile ? 0.7 : 0.9}
          hideGreeting={scrollOffset > 0.2}
        />
      </group>

      {/* About Page Elements (Planets/Orbit) */}
      <group
        visible={scrollClamped > 0.3}
        position-x={THREE.MathUtils.lerp(10, 0, (scrollClamped - 0.3) * 3)} // Fly in from right
      >
        <Planet position={[2, 1, -2]} size={0.3} color="#3b82f6" />
        <Planet position={[2.5, -1, -3]} size={0.2} color="#8b5cf6" />
        <Planet position={[1.5, 2, -4]} size={0.15} color="#4f46e5" />

        <OrbitLine
          radius={2.5}
          rotation={[Math.PI / 4, 0, 0]}
          color="#3b82f6"
          position={[isMobile ? 0 : -1.5, -0.2, 0]}
        />
      </group>

      <Environment preset="city" />

      {/* Soft ground glow */}
      <mesh
        rotation={[-Math.PI / 2, 0, 0]}
        position={[0, -1.3, 0]}
        receiveShadow
      >
        <planeGeometry args={[20, 20]} />
        <MeshDistortMaterial
          transparent
          opacity={0.1}
          color="#1e1b4b"
          distort={0.4}
          speed={2}
        />
      </mesh>
    </>
  );
}
