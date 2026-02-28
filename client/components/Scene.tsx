import { Canvas } from "@react-three/fiber";
import { Experience } from "./Experience";
import { Preload } from "@react-three/drei";

interface SceneProps {
  started: boolean;
  onStart: () => void;
}

export default function Scene({ started, onStart }: SceneProps) {
  return (
    <div className="fixed inset-0 z-0 pointer-events-none">
      <Canvas
        shadows
        camera={{ position: [0, 0, 5], fov: 30 }}
        gl={{ antialias: true, alpha: true }}
        dpr={[1, 2]}
      >
        <color attach="background" args={["#050505"]} />
        <fog attach="fog" args={["#050505", 5, 15]} />

        <Experience started={started} />

        <Preload all />
      </Canvas>
    </div>
  );
}
