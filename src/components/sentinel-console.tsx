"use client";

import { useEffect, useState } from "react";
import { ChevronDown, ChevronRight } from "lucide-react";

const SPEED_SERIES = [45.0, 48.6, 53.2, 59.8, 64.5, 61.2, 54.8, 49.1, 43.4, 46.7];

const ROUTE_POINTS = [
  { x: 24, y: 88, lat: "-3.9982", lon: "-79.2084" },
  { x: 58, y: 74, lat: "-3.9969", lon: "-79.2068" },
  { x: 96, y: 66, lat: "-3.9954", lon: "-79.2055" },
  { x: 136, y: 78, lat: "-3.9942", lon: "-79.2041" },
  { x: 176, y: 52, lat: "-3.9931", lon: "-79.2028" },
  { x: 214, y: 38, lat: "-3.9918", lon: "-79.2014" },
  { x: 252, y: 46, lat: "-3.9905", lon: "-79.1998" },
  { x: 288, y: 24, lat: "-3.9892", lon: "-79.1981" },
];

const SAMPLE_EVENTS = [
  { id: "01", title: "EXCESO DE VELOCIDAD (64.5 KM/H)", time: "HACE 2 MIN" },
  { id: "02", title: "FRENADO BRUSCO EN RUTA", time: "HACE 8 MIN" },
];

export function SentinelConsole() {
  const [tick, setTick] = useState(0);
  const [activePanel, setActivePanel] = useState<"map" | "events" | null>(null);

  useEffect(() => {
    const timer = setInterval(() => {
      setTick((prev) => prev + 1);
    }, 1400);
    return () => clearInterval(timer);
  }, []);

  const currentSpeed = SPEED_SERIES[tick % SPEED_SERIES.length];
  const activeEventsCount = currentSpeed >= 58 ? 2 : 1;
  const visibleEvents = SAMPLE_EVENTS.slice(0, activeEventsCount);
  const point = ROUTE_POINTS[tick % ROUTE_POINTS.length];

  return (
    <div className="border border-neutral-200 dark:border-white/10 bg-white/95 dark:bg-neutral-950/90 backdrop-blur-sm p-4 sm:p-6 font-sans text-xs sm:text-sm shadow-sm">
      {/* Header */}
      <div className="flex items-center justify-between border-b border-neutral-200 dark:border-white/10 pb-3.5 sm:pb-4">
        <div className="flex items-center gap-2.5">
          <span className="h-2.5 w-2.5 rounded-full bg-[#3CC6D9] animate-pulse" />
          <span className="text-neutral-900 dark:text-neutral-100 text-sm sm:text-base font-semibold tracking-wider">
            VEHÍCULO MONITOREADO
          </span>
        </div>
        <span className="text-neutral-600 dark:text-neutral-300 text-[11px] sm:text-xs font-medium tracking-widest border border-neutral-200 dark:border-white/10 px-2.5 py-0.5">
          EN RUTA
        </span>
      </div>

      {/* Live Metrics */}
      <div className="grid grid-cols-2 gap-4 py-4 border-b border-neutral-200 dark:border-white/10">
        <div>
          <div className="text-neutral-500 dark:text-neutral-400 text-[11px] sm:text-xs font-medium tracking-widest uppercase">VELOCIDAD</div>
          <div className="text-2xl sm:text-[1.75rem] font-semibold text-neutral-900 dark:text-neutral-100 mt-1 tabular-nums">
            {currentSpeed.toFixed(1)} <span className="text-xs sm:text-sm font-medium text-neutral-500">KM/H</span>
          </div>
        </div>

        <div>
          <div className="text-neutral-500 dark:text-neutral-400 text-[11px] sm:text-xs font-medium tracking-widest uppercase">EVENTOS DE RIESGO</div>
          <div className="text-2xl sm:text-[1.75rem] font-semibold text-neutral-900 dark:text-neutral-100 mt-1 tabular-nums">
            {activeEventsCount}{" "}
            <span className="text-xs sm:text-sm font-medium text-neutral-500">
              {activeEventsCount === 1 ? "EVENTO" : "EVENTOS"}
            </span>
          </div>
        </div>
      </div>

      {/* Interactive Toggles */}
      <div className="pt-3 space-y-2 text-xs sm:text-[13px] font-medium">
        <button
          type="button"
          onClick={() => setActivePanel(activePanel === "map" ? null : "map")}
          aria-expanded={activePanel === "map"}
          className={`w-full min-h-[38px] px-2.5 py-2 border flex items-center justify-between text-left transition cursor-pointer ${
            activePanel === "map"
              ? "border-neutral-900 dark:border-white/40 bg-neutral-100 dark:bg-white/10 text-neutral-900 dark:text-white"
              : "border-neutral-200/80 dark:border-white/10 bg-neutral-50/70 dark:bg-black/40 text-neutral-700 dark:text-neutral-300 hover:border-neutral-400 dark:hover:border-white/25"
          }`}
        >
          <span>&gt; RASTREO SATELITAL: EN LÍNEA</span>
          {activePanel === "map" ? (
            <ChevronDown className="h-3.5 w-3.5 shrink-0" />
          ) : (
            <ChevronRight className="h-3.5 w-3.5 shrink-0" />
          )}
        </button>

        {activePanel === "map" && (
          <div className="border border-neutral-200 dark:border-white/15 bg-neutral-100/90 dark:bg-black/90 p-3 space-y-2">
            <div className="flex items-center justify-between text-[11px] sm:text-xs text-neutral-500 dark:text-neutral-400">
              <span>MAPA EN VIVO · COORD. {point.lat}, {point.lon}</span>
              <span className="text-[#3CC6D9]">GPS ACTIVO</span>
            </div>

            <div className="relative h-28 w-full overflow-hidden border border-neutral-200 dark:border-white/10 bg-white dark:bg-neutral-950">
              <svg viewBox="0 0 310 110" className="h-full w-full">
                {/* Subtle map grid */}
                <defs>
                  <pattern id="mapGrid" width="24" height="24" patternUnits="userSpaceOnUse">
                    <path
                      d="M 24 0 L 0 0 0 24"
                      fill="none"
                      stroke="currentColor"
                      strokeOpacity="0.08"
                      strokeWidth="1"
                    />
                  </pattern>
                </defs>
                <rect width="310" height="110" fill="url(#mapGrid)" />

                {/* Route line */}
                <polyline
                  fill="none"
                  stroke="currentColor"
                  strokeOpacity="0.3"
                  strokeWidth="2"
                  strokeDasharray="4 3"
                  points={ROUTE_POINTS.map((p) => `${p.x},${p.y}`).join(" ")}
                />

                {/* Pulsing ring + moving vehicle dot */}
                <circle
                  cx={point.x}
                  cy={point.y}
                  r="10"
                  fill="#3CC6D9"
                  fillOpacity="0.22"
                  className="transition-all duration-700 ease-out"
                />
                <circle
                  cx={point.x}
                  cy={point.y}
                  r="4.5"
                  fill="#3CC6D9"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  className="transition-all duration-700 ease-out"
                />
              </svg>
            </div>
          </div>
        )}

        <button
          type="button"
          onClick={() => setActivePanel(activePanel === "events" ? null : "events")}
          aria-expanded={activePanel === "events"}
          className={`w-full min-h-[38px] px-2.5 py-2 border flex items-center justify-between text-left transition cursor-pointer ${
            activePanel === "events"
              ? "border-neutral-900 dark:border-white/40 bg-neutral-100 dark:bg-white/10 text-neutral-900 dark:text-white"
              : "border-neutral-200/80 dark:border-white/10 bg-neutral-50/70 dark:bg-black/40 text-neutral-700 dark:text-neutral-300 hover:border-neutral-400 dark:hover:border-white/25"
          }`}
        >
          <span>&gt; TELEMETRÍA: GPS · 4G LTE · CLOUD · TLS</span>
          {activePanel === "events" ? (
            <ChevronDown className="h-3.5 w-3.5 shrink-0" />
          ) : (
            <ChevronRight className="h-3.5 w-3.5 shrink-0" />
          )}
        </button>

        {activePanel === "events" && (
          <div className="border border-neutral-200 dark:border-white/15 bg-neutral-100/90 dark:bg-black/90 p-3 space-y-2">
            {visibleEvents.map((ev) => (
              <div
                key={ev.id}
                className="flex items-center justify-between gap-2 border-b last:border-b-0 border-neutral-200 dark:border-white/10 pb-1.5 last:pb-0 text-[11px] sm:text-xs"
              >
                <span className="text-neutral-900 dark:text-white font-semibold">
                  {ev.id} &middot; {ev.title}
                </span>
                <span className="text-neutral-500 shrink-0">{ev.time}</span>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
