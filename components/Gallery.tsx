"use client";

import Image from "next/image";
import { useState } from "react";

export function Gallery({ images, name }: { images: { src: string; label: string; cut?: boolean }[]; name: string }) {
  const [on, setOn] = useState(0);
  return (
    <div>
      <div className="relative aspect-square overflow-hidden rounded-lg bg-mist">
        {images.map((im, i) => (
          <Image key={im.src} src={im.src} alt={i === on ? `${name}, ${im.label}` : ""} fill preload={i === 0} sizes="(max-width: 1024px) 100vw, 58vw" className={`transition-opacity duration-500 ${im.cut ? "object-contain p-[7%] mix-blend-multiply" : "object-cover mix-blend-multiply"} ${i === on ? "opacity-100" : "opacity-0"}`} />
        ))}
      </div>
      <ul className="mt-3 grid grid-cols-4 gap-3">
        {images.map((im, i) => (
          <li key={im.src}>
            <button type="button" aria-label={`Show ${im.label}`} aria-pressed={i === on} onClick={() => setOn(i)} className={`relative block aspect-square w-full overflow-hidden rounded-md bg-mist transition-shadow ${i === on ? "ring-2 ring-ink ring-offset-2" : "hover:ring-2 hover:ring-line hover:ring-offset-2"}`}>
              <Image src={im.src} alt="" fill sizes="15vw" className={im.cut ? "object-contain p-[7%] mix-blend-multiply" : "object-cover mix-blend-multiply"} />
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}
