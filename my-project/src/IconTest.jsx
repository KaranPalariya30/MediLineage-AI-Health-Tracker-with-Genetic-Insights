import React from "react";
import { Activity } from "lucide-react";

export default function IconTest() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center gap-8 p-8"
      style={{
        background: "linear-gradient(to bottom, #2563eb, #7c3aed)", // blue-600 → purple-700
      }}
    >

      {/* Test 1: Default Lucide Icon */}
      <div className="p-4 bg-white/20 rounded-xl text-white">
        <p className="mb-2 font-semibold">Test 1: Default Lucide Icon</p>
        <Activity className="w-10 h-10" strokeWidth={2.5} />
      </div>

      {/* Test 2: Tailwind forced white */}
      <div className="p-4 bg-white/20 rounded-xl text-white">
        <p className="mb-2 font-semibold">Test 2: Tailwind text-white stroke-white</p>
        <Activity className="w-10 h-10 text-white stroke-white opacity-100" strokeWidth={2.5} />
      </div>

      {/* Test 3: Inline hardcoded style */}
      <div className="p-4 bg-white/20 rounded-xl text-white">
        <p className="mb-2 font-semibold">Test 3: Inline Style (should override EVERYTHING)</p>
        <Activity
          className="w-10 h-10"
          strokeWidth={2.5}
          style={{
            stroke: "#ffffff",
            color: "#ffffff",
            opacity: 1,
            strokeOpacity: 1,
            fill: "none",
          }}
        />
      </div>

      {/* Test 4: Raw SVG (isolates Lucide cause) */}
      <div className="p-4 bg-white/20 rounded-xl text-white">
        <p className="mb-2 font-semibold">Test 4: Raw SVG Plain</p>
        <svg
          className="w-10 h-10"
          viewBox="0 0 24 24"
          style={{
            stroke: "#ffffff",
            strokeWidth: 2.5,
            fill: "none",
            opacity: 1,
          }}
        >
          <path
            d="M3 12h18M3 6h18M3 18h18"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </div>

    </div>
  );
}
