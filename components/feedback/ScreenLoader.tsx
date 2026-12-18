"use client";

import { useEffect, useState } from "react";

export default function ScreenLoader() {
  const [phase, setPhase] = useState<"visible" | "fading" | "done">("visible");

  useEffect(() => {
    const fadeTimer = window.setTimeout(() => setPhase("fading"), 280);
    const doneTimer = window.setTimeout(() => setPhase("done"), 560);
    return () => {
      window.clearTimeout(fadeTimer);
      window.clearTimeout(doneTimer);
    };
  }, []);

  if (phase === "done") return null;

  return (
    <div
      aria-hidden="true"
      className={`fixed inset-0 z-[9999] flex flex-col items-center justify-center bg-paper transition-opacity duration-300 motion-reduce:transition-none ${
        phase === "fading" ? "pointer-events-none opacity-0" : "opacity-100"
      }`}
    >
      <div className="relative flex h-20 w-20 items-center justify-center">
        <span className="absolute inset-0 rounded-2xl border-2 border-[#ff5e14]/30 animate-ping motion-reduce:animate-none" />
        <span className="absolute inset-1 rounded-2xl border border-[#ff5e14]/60 animate-pulse motion-reduce:animate-none" />
        <img
          src="/brand/app-icon.png"
          alt="The Middleman"
          width={48}
          height={48}
          className="relative h-12 w-12 rounded-xl object-contain animate-[pulse_0.9s_ease-in-out_infinite] motion-reduce:animate-none"
        />
      </div>
      <p className="mt-4 font-display text-sm font-semibold tracking-tight text-bone">
        The Middleman
      </p>
    </div>
  );
}
