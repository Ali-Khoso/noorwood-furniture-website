"use client";

import Image from "next/image";
import { useEffect, useId, useRef, useState } from "react";

const clamp = (n: number) => Math.min(1, Math.max(0, n));

/** Turns an hour of the day (6 to 22) into the four values the CSS layers read. */
function lightAt(hour: number) {
  return {
    "--day": clamp((hour - 6) / 13),
    "--cool": clamp((10 - hour) / 4),
    "--warm": clamp(1 - Math.abs(hour - 17.5) / 4),
    "--night": clamp((hour - 18) / 3),
  } as React.CSSProperties;
}

const clock = (hour: number) => {
  const h = Math.floor(hour);
  const m = Math.round((hour - h) * 60);
  return `${((h + 11) % 12) + 1}:${String(m).padStart(2, "0")} ${h < 12 ? "am" : "pm"}`;
};

const phase = (hour: number) => (hour < 10 ? "Morning" : hour < 15 ? "Midday" : hour < 19 ? "Late sun" : "Lamplight");

/**
 * A photograph with a time-of-day control. With `sweep`, the light moves from
 * morning to late afternoon once on load, then belongs to the visitor.
 */
export function LightRoom({
  src, alt, children, sweep = false, start = 16.5, className = "", scrim = "", position = "center",
}: {
  src: string; alt: string; children?: React.ReactNode; sweep?: boolean; start?: number; className?: string; scrim?: string; position?: string;
}) {
  const id = useId();
  const [hour, setHour] = useState(sweep ? 6.5 : start);
  const frame = useRef(0);

  useEffect(() => {
    if (!sweep) return;
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const length = still ? 1 : 4200;
    let t0 = 0;
    const tick = (t: number) => {
      t0 ||= t - (still ? 1 : 0);
      const k = clamp((t - t0) / length);
      const eased = k < 0.5 ? 2 * k * k : 1 - (-2 * k + 2) ** 2 / 2;
      setHour(6.5 + (start - 6.5) * eased);
      if (k < 1) frame.current = requestAnimationFrame(tick);
    };
    frame.current = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame.current);
  }, [sweep, start]);

  return (
    <div className={`light-room relative isolate flex flex-col overflow-hidden bg-ink text-white ${className}`} style={lightAt(hour)}>
      <div className="absolute inset-0 -z-10 isolate overflow-hidden" >
        <Image src={src} alt={alt} fill preload={sweep} sizes="100vw" className="photo object-cover" style={{ objectPosition: position }} />
        <div className="beam absolute" aria-hidden="true" />
        <div className="cool absolute inset-0" aria-hidden="true" />
        <div className="warm absolute inset-0" aria-hidden="true" />
        <div className="night absolute inset-0" aria-hidden="true" />
        <div className={`absolute inset-0 ${scrim}`} aria-hidden="true" />
      </div>
      {children}
      <div className="wrap mt-auto pb-8 md:pb-10">
        <div className="max-w-md">
          <div className="flex items-baseline justify-between gap-4">
            <label htmlFor={id}>Move the sun</label>
            <output htmlFor={id} className="tabular-nums">{phase(hour)}, {clock(Math.round(hour * 2) / 2)}</output>
          </div>
          <input
            id={id} type="range" min={6} max={22} step={0.5} value={Math.round(hour * 2) / 2}
            aria-valuetext={`${phase(hour)}, ${clock(Math.round(hour * 2) / 2)}`}
            className="day-range mt-2"
            onChange={(e) => { cancelAnimationFrame(frame.current); setHour(Number(e.target.value)); }}
          />
        </div>
      </div>
    </div>
  );
}
