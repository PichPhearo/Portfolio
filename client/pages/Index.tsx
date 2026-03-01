import { Suspense, useEffect, useState } from "react";
import Scene from "@/components/Scene";
import Overlay from "@/components/Overlay";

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
    </main>
  );
}
