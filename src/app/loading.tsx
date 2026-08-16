"use client";

import { useEffect, useState } from "react";

export default function Loading() {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    let current = 0;

    const interval = setInterval(() => {
      current += Math.floor(Math.random() * 4) + 1;

      if (current >= 100) {
        current = 100;
        clearInterval(interval);
      }

      setProgress(current);
    }, 45);

    return () => clearInterval(interval);
  }, []);

  return (
    <div
      dir="rtl"
      className="fixed inset-0 z-[9999] flex min-h-screen flex-col justify-between bg-ink px-6 py-6 text-cream sm:px-10 sm:py-8"
    >
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="font-display text-lg font-bold tracking-tight">
          Robo <span className="text-orange">Academy</span>
        </div>

        <div className="font-ui text-[11px] tracking-[0.2em] text-cream/40">
          ACADEMY
        </div>
      </div>

      {/* Center */}
      <div className="mx-auto w-full max-w-6xl">
        <div className="flex items-end justify-between">
          <div className="overflow-hidden">
            <div
              className="font-display text-[18vw] font-bold leading-[0.8] tracking-[-0.06em] text-cream transition-transform duration-300"
            >
              {String(progress).padStart(2, "0")}
            </div>
          </div>

          <div className="mb-2 hidden text-left sm:block">
            <p className="font-ui text-xs text-cream/40">
              LOADING EXPERIENCE
            </p>
            <div className="mt-2 h-px w-24 bg-orange" />
          </div>
        </div>

        {/* Progress */}
        <div className="mt-8 h-[2px] w-full overflow-hidden bg-cream/10">
          <div
            className="h-full bg-orange transition-[width] duration-100 ease-out"
            style={{ width: `${progress}%` }}
          />
        </div>
      </div>

      {/* Footer */}
      <div className="flex items-end justify-between">
        <p className="font-ui text-[11px] text-cream/35">
          Learn. Build. Create.
        </p>

        <p className="font-ui text-[11px] text-cream/35">
          © Robo Academy
        </p>
      </div>
    </div>
  );
}