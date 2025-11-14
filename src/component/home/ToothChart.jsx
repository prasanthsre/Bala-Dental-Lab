import React, { useState } from "react";

/**
 * Enhanced Realistic Tooth Chart Component
 * Larger, more detailed, and visually realistic with gradients and subtle shadows.
 */
export default function ToothChartRealistic({ upper = true }) {
  const teeth = Array.from({ length: 16 }).map((_, i) => i + 1);
  const [toothData, setToothData] = useState(
    teeth.map((t) => ({
      number: upper ? t : 32 - t + 1,
      status: "normal",
    }))
  );
  const [activeTooth, setActiveTooth] = useState(null);

  const radius = 160; // Larger arch radius
  const colors = {
    normal: "url(#toothGradient)",
    extraction: "#f87171",
    caries: "#facc15",
    implant: "#60a5fa",
    treated: "#34d399",
  };

  // More realistic curved tooth paths
  const getToothPath = (index) => {
    if (index < 2)
      return "M -9 0 Q 0 -22 9 0 Q 0 16 -9 0 Z"; // incisors
    if (index < 4)
      return "M -10 0 Q 0 -26 10 0 Q 2 18 -10 12 Z"; // canines
    if (index < 8)
      return "M -12 -3 Q 0 -20 12 -3 Q 12 16 -12 16 Z"; // premolars
    return "M -14 -4 Q 0 -18 14 -4 Q 14 20 -14 20 Z"; // molars
  };

  const handleStatusChange = (toothNumber, newStatus) => {
    setToothData((prev) =>
      prev.map((t) =>
        t.number === toothNumber ? { ...t, status: newStatus } : t
      )
    );
    setActiveTooth(null);
  };

  return (
    <div className="relative flex flex-col items-center">
      <svg
        viewBox="-220 -220 440 440"
        className="w-[450px] h-[450px] select-none cursor-pointer drop-shadow-md"
      >
        <defs>
          {/* Gradient to simulate tooth enamel */}
          <radialGradient id="toothGradient" cx="50%" cy="40%" r="60%">
            <stop offset="0%" stopColor="#fff" />
            <stop offset="70%" stopColor="#f5f5f5" />
            <stop offset="100%" stopColor="#e5e5e5" />
          </radialGradient>

          {/* Subtle shadow under each tooth */}
          <filter id="toothShadow" x="-50%" y="-50%" width="200%" height="200%">
            <feDropShadow dx="0" dy="1" stdDeviation="1" floodOpacity="0.25" />
          </filter>
        </defs>

        <g transform={upper ? "rotate(0)" : "rotate(180)"}>
          {toothData.map((tooth, i) => {
            const angle = (i / toothData.length) * Math.PI;
            const x = Math.cos(angle) * radius;
            const y = Math.sin(angle) * radius;
            const isActive = activeTooth === tooth.number;
            const path = getToothPath(i);

            return (
              <g
                key={tooth.number}
                transform={`translate(${x},${y})`}
                onClick={(e) => {
                  e.stopPropagation();
                  setActiveTooth(isActive ? null : tooth.number);
                }}
                className="transition-transform hover:scale-110"
              >
                <path
                  d={path}
                  fill={colors[tooth.status]}
                  stroke="#555"
                  strokeWidth="1.8"
                  strokeLinejoin="round"
                  filter="url(#toothShadow)"
                />
                <text
                  x="0"
                  y="6"
                  textAnchor="middle"
                  fontSize="8"
                  fontWeight="bold"
                  fill="#222"
                >
                  {tooth.number}
                </text>

                {isActive && (
                  <foreignObject
                    x="-50"
                    y={upper ? -85 : 20}
                    width="100"
                    height="75"
                  >
                    <div className="bg-white border border-gray-300 rounded-xl shadow-lg text-xs p-2 absolute z-50">
                      {["normal", "extraction", "caries", "implant", "treated"].map(
                        (opt) => (
                          <div
                            key={opt}
                            onClick={() =>
                              handleStatusChange(tooth.number, opt)
                            }
                            className={`cursor-pointer px-2 py-1 rounded hover:bg-gray-100 ${
                              tooth.status === opt
                                ? "bg-gray-200 font-semibold"
                                : ""
                            }`}
                          >
                            {opt.charAt(0).toUpperCase() + opt.slice(1)}
                          </div>
                        )
                      )}
                    </div>
                  </foreignObject>
                )}
              </g>
            );
          })}
        </g>
      </svg>

      <div className="text-xs text-gray-600 mt-3">
        {upper ? "Upper Arch" : "Lower Arch"} • Click a tooth to select status
      </div>
    </div>
  );
}
