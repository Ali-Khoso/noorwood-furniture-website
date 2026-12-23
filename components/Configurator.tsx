"use client";

import Image from "next/image";
import { useState } from "react";
import { type Piece, type Timber, estimate, rupees, timbers } from "@/lib/pieces";
import { Button } from "./Button";

export function Configurator({ piece }: { piece: Piece }) {
  const [size, setSize] = useState(0);
  const [timber, setTimber] = useState<Timber>(piece.timber);
  const q = new URLSearchParams({ piece: piece.slug, size: String(size), timber });

  return (
    <div className="mt-8">
      <fieldset>
        <legend className="font-medium">Size</legend>
        <div className="mt-3 grid gap-2">
          {piece.sizes.map((s, i) => (
            <label key={s.label} className="flex min-h-12 cursor-pointer items-center gap-3 rounded-lg px-4 ring-1 ring-inset ring-line transition-shadow has-checked:ring-2 has-checked:ring-ink has-focus-visible:outline-2 has-focus-visible:outline-offset-4">
              <input type="radio" name="size" checked={i === size} onChange={() => setSize(i)} className="h-4 w-4 accent-ink" />
              {s.label}
            </label>
          ))}
        </div>
      </fieldset>
      <fieldset className="mt-7">
        <legend className="font-medium">Wood</legend>
        <div className="mt-3 grid grid-cols-4 gap-2">
          {(Object.keys(timbers) as Timber[]).map((t) => (
            <label key={t} className="group cursor-pointer text-center text-sm">
              <input type="radio" name="timber" checked={t === timber} onChange={() => setTimber(t)} className="peer sr-only" />
              <span className="relative block aspect-[4/3] overflow-hidden rounded-md ring-offset-2 peer-checked:ring-2 peer-checked:ring-ink peer-focus-visible:outline-2 peer-focus-visible:outline-offset-4">
                <Image src={timbers[t].image} alt="" fill sizes="120px" className="object-cover" />
              </span>
              <span className="mt-2 block">{timbers[t].label}</span>
            </label>
          ))}
        </div>
        {timber !== piece.timber && <p className="mt-3 text-sm text-moss">The photos show {timbers[piece.timber].label.toLowerCase()}. We send you a sample in {timbers[timber].label.toLowerCase()} before we start.</p>}
      </fieldset>
      <div className="mt-8 flex flex-wrap items-end justify-between gap-5 border-t border-line pt-6">
        <p aria-live="polite">
          <span className="block text-moss">Estimate</span>
          <span className="font-display text-4xl font-semibold tracking-tight tabular-nums">{rupees(estimate(piece, size, timber))}</span>
        </p>
        <Button href={`/contact?${q}`} tone="ink">Ask about this piece</Button>
      </div>
      <p className="mt-4 text-moss">Made in {piece.weeks} weeks. You approve a drawing first.</p>
    </div>
  );
}
