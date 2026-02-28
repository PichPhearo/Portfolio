import { Suspense, useEffect, useState } from "react";
import Scene from "@/components/Scene";
import Overlay from "@/components/Overlay";
import { Loader } from "@react-three/drei";

export default function Index() {
  const [started, setStarted] = useState(true);

  const startExperience = () => {
    setStarted(true);
  };

  return (
    <main className="relative w-full bg-[#050505]">
      <Suspense fallback={null}>
        <Scene started={started} onStart={startExperience} />
      </Suspense>

      <Overlay started={started} onStart={startExperience} />

      <Loader
        containerStyles={{
          background: "#050505",
        }}
        innerStyles={{
          background: "#3b82f6",
        }}
      />
    </main>
  );
}
