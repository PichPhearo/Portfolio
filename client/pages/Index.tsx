import { Suspense, useState, useEffect } from "react";
import Scene from "@/components/Scene";
import Overlay from "@/components/Overlay";

export default function Index() {
  const [started, setStarted] = useState(true);

  // Disable browser scroll restoration and force top on every load/refresh
  useEffect(() => {
    if ("scrollRestoration" in history) {
      history.scrollRestoration = "manual";
    }
    window.scrollTo({ top: 0, behavior: "instant" as ScrollBehavior });
  }, []);

  const startExperience = () => {
    setStarted(true);
  };

  return (
    <main className="relative w-full bg-[#050505]">
      <Suspense fallback={null}>
        <Scene started={started} />
      </Suspense>

      <Overlay started={started} onStart={startExperience} />
    </main>
  );
}
