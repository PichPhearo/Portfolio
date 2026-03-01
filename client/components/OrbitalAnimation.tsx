import { useRef, useMemo, useEffect, useState } from "react";
import { Line } from "@react-three/drei";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

// Cubic Bezier easing function
const cubicBezier = (t: number, p1: number, p2: number): number => {
  // Approximating cubic bezier with simpler formula
  // Using ease-out: starts fast, slows down at end
  const c1 = 1 - p1;
  const c2 = 1 - p2;
  return 1 - Math.pow(1 - t, 3);
};

// Animation phases
type AnimationPhase =
  | "waiting"
  | "merging"
  | "merged"
  | "blooming"
  | "orbiting";

interface OrbitalNode {
  id: number;
  angle: number;
  radius: number;
  color: string;
}

interface OrbitalAnimationProps {
  position?: [number, number, number];
  nodeColors?: string[];
  nodeSize?: number;
  centralColor?: string;
  /** Delay in seconds before animation starts - syncs with text fade-in */
  startDelay?: number;
}

export function OrbitalAnimation({
  position = [0, 0, 0],
  nodeColors = [
    "#61DAFB",
    "#F7DF1E",
    "#E34F26",
    "#1572B6",
    "#777BB4",
    "#FF2D20",
  ],
  nodeSize = 0.15,
  centralColor = "#8b5cf6",
  startDelay = 0,
}: OrbitalAnimationProps) {
  const groupRef = useRef<THREE.Group>(null);
  const nodesRef = useRef<THREE.Mesh[]>([]);
  const centralRef = useRef<THREE.Mesh>(null);

  const [phase, setPhase] = useState<AnimationPhase>("merging");
  const [animationProgress, setAnimationProgress] = useState(0);

  // Animation timing (in seconds) - faster bloom
  const mergeDuration = 0.8;
  const mergedPauseDuration = 0.4;
  const bloomDuration = 0.8;
  const orbitSpeed = 0.5;

  // Initial radial positions (6 nodes in a circle)
  const initialRadius = 1.2;
  const nodes: OrbitalNode[] = useMemo(() => {
    return nodeColors.map((color, i) => ({
      id: i,
      angle: (i / 6) * Math.PI * 2,
      radius: initialRadius,
      color,
    }));
  }, [nodeColors]);

  // Animation state refs (to avoid re-renders)
  const animState = useRef({
    phase: "waiting" as AnimationPhase | "waiting",
    progress: 0,
    orbitAngle: 0,
    mergedTime: 0,
    spiralAngle: 0,
    elapsedTime: 0,
  });

  // Start animation on mount
  useEffect(() => {
    // Start with waiting phase (will transition to merging after delay)
    setPhase("waiting");
    setAnimationProgress(0);
    animState.current = {
      phase: "waiting",
      progress: 0,
      orbitAngle: 0,
      mergedTime: 0,
      spiralAngle: 0,
      elapsedTime: 0,
    };
  }, []);

  useFrame((state, delta) => {
    const anim = animState.current;

    // Handle waiting phase - delay before starting animation
    if (anim.phase === "waiting") {
      anim.elapsedTime += delta;

      // Keep nodes in initial orbital positions during wait
      if (anim.elapsedTime >= startDelay) {
        anim.phase = "merging";
        anim.elapsedTime = 0;
        setPhase("merging");
      }
      return; // Skip rest of animation during wait
    }

    // Update orbit angle for continuous rotation
    anim.orbitAngle += delta * orbitSpeed;
    anim.spiralAngle += delta * 2; // Spiral rotation during merge

    switch (anim.phase) {
      case "merging": {
        // Progress from 0 to 1
        anim.progress += delta / mergeDuration;

        if (anim.progress >= 1) {
          anim.progress = 1;
          anim.phase = "merged";
          anim.mergedTime = 0;
          setPhase("merged");
        }

        // Apply easing
        const easedProgress = cubicBezier(anim.progress, 0.33, 0);
        setAnimationProgress(easedProgress);
        break;
      }

      case "merged": {
        anim.mergedTime += delta;

        if (anim.mergedTime >= mergedPauseDuration) {
          anim.phase = "blooming";
          anim.progress = 0;
          setPhase("blooming");
        }
        break;
      }

      case "blooming": {
        anim.progress += delta / bloomDuration;

        if (anim.progress >= 1) {
          anim.progress = 1;
          anim.phase = "orbiting";
          setPhase("orbiting");
        }

        // Apply easing (reverse - starts slow, speeds up)
        const easedProgress = cubicBezier(anim.progress, 0.33, 0);
        setAnimationProgress(easedProgress);
        break;
      }

      case "orbiting":
        // Continuous orbiting handled below
        break;
    }

    // Update node positions
    nodesRef.current.forEach((node, i) => {
      if (!node) return;

      const nodeData = nodes[i];
      let x: number, y: number, z: number;

      if (anim.phase === "waiting" || anim.phase === "merging") {
        // Spiral inward toward center
        const progress = cubicBezier(anim.progress, 0.33, 0);
        const currentRadius = initialRadius * (1 - progress);

        // Add spiral effect
        const spiralOffset = progress * Math.PI * 4; // 2 full rotations during merge
        const currentAngle = nodeData.angle + anim.spiralAngle + spiralOffset;

        x = Math.cos(currentAngle) * currentRadius;
        y = Math.sin(currentAngle) * currentRadius;
        z = Math.sin(currentAngle * 2) * currentRadius * 0.3; // 3D spiral effect

        // Scale down as they merge
        const scale = 1 - progress * 0.5;
        node.scale.setScalar(scale);
      } else if (anim.phase === "merged") {
        // All nodes at center, barely visible
        x = 0;
        y = 0;
        z = 0;
        node.scale.setScalar(0.05);
      } else if (anim.phase === "blooming") {
        // Expand outward from center
        const progress = cubicBezier(anim.progress, 0.33, 0);
        const currentRadius = initialRadius * progress;

        // Spiral outward
        const spiralOffset = (1 - progress) * Math.PI * 4;
        const currentAngle = nodeData.angle + anim.orbitAngle - spiralOffset;

        x = Math.cos(currentAngle) * currentRadius;
        y = Math.sin(currentAngle) * currentRadius;
        z = Math.sin(currentAngle * 2) * currentRadius * 0.3;

        // Scale up as they expand
        const scale = 0.5 + progress * 0.5;
        node.scale.setScalar(scale);
      } else {
        // Waiting or Orbiting - initial orbital positions
        const currentAngle =
          nodeData.angle + (anim.phase === "orbiting" ? anim.orbitAngle : 0);
        x = Math.cos(currentAngle) * initialRadius;
        y = Math.sin(currentAngle) * initialRadius;
        z = Math.sin(currentAngle * 2) * initialRadius * 0.2;
        node.scale.setScalar(1);
      }

      node.position.set(x, y, z);
    });

    // Update central circle
    if (centralRef.current) {
      if (anim.phase === "merging") {
        // Central circle grows as nodes approach
        const progress = cubicBezier(anim.progress, 0.33, 0);
        centralRef.current.scale.setScalar(0.2 + progress * 0.8);
        (centralRef.current.material as THREE.MeshStandardMaterial).opacity =
          progress;
      } else if (anim.phase === "merged") {
        // Full central circle
        centralRef.current.scale.setScalar(1);
        (centralRef.current.material as THREE.MeshStandardMaterial).opacity = 1;
      } else if (anim.phase === "blooming") {
        // Central circle shrinks as nodes expand
        const progress = cubicBezier(anim.progress, 0.33, 0);
        centralRef.current.scale.setScalar(1 - progress * 0.8);
        (centralRef.current.material as THREE.MeshStandardMaterial).opacity =
          1 - progress;
      } else {
        // Orbiting - central circle minimal
        centralRef.current.scale.setScalar(0.2);
        (centralRef.current.material as THREE.MeshStandardMaterial).opacity =
          0.2;
      }
    }
  });

  return (
    <group ref={groupRef} position={position}>
      {/* Central unified circle */}
      <mesh ref={centralRef}>
        <sphereGeometry args={[nodeSize * 1.5, 32, 32]} />
        <meshStandardMaterial
          color={centralColor}
          emissive={centralColor}
          emissiveIntensity={0.8}
          transparent
          opacity={0}
          metalness={0.3}
          roughness={0.4}
        />
      </mesh>

      {/* Orbital nodes */}
      {nodes.map((node, i) => (
        <mesh
          key={node.id}
          ref={(el) => {
            if (el) nodesRef.current[i] = el;
          }}
        >
          <sphereGeometry args={[nodeSize, 32, 32]} />
          <meshStandardMaterial
            color={node.color}
            emissive={node.color}
            emissiveIntensity={0.5}
            metalness={0.5}
            roughness={0.3}
          />
        </mesh>
      ))}

      {/* Connecting lines for visual effect during orbit */}
      {phase === "orbiting" && (
        <group>
          {nodes.map((node, i) => {
            const nextNode = nodes[(i + 1) % nodes.length];
            return (
              <OrbitLine
                key={`line-${i}`}
                startAngle={node.angle}
                endAngle={nextNode.angle}
                radius={initialRadius}
                color={node.color}
              />
            );
          })}
        </group>
      )}
    </group>
  );
}

// Simple orbit line component
function OrbitLine({
  startAngle,
  endAngle,
  radius,
  color,
}: {
  startAngle: number;
  endAngle: number;
  radius: number;
  color: string;
}) {
  const points = useMemo(() => {
    const pts: [number, number, number][] = [];
    const segments = 32;
    for (let i = 0; i <= segments; i++) {
      const t = i / segments;
      const angle = startAngle + (endAngle - startAngle) * t;
      pts.push([Math.cos(angle) * radius, Math.sin(angle) * radius, 0]);
    }
    return pts;
  }, [startAngle, endAngle, radius]);

  return (
    <Line
      points={points}
      color={color}
      lineWidth={1}
      transparent
      opacity={0.3}
    />
  );
}
