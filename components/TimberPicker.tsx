"use client";

import Image from "next/image";
import { useState } from "react";
import { type Timber, timbers } from "@/lib/pieces";

const ids = Object.keys(timbers) as Timber[];

/** The whole section becomes the wood you choose. */
export function TimberPicker() {
  const [on, setOn] = useState<Timber>("walnut");
  const t = timbers[on];
  return (
    <section aria-labelledby="timber-title" className="relative isolate overflow-hidden bg-ink">
      {ids.map((id) => (
        <Image key={id} src={timbers[id].image} alt="" fill sizes="100vw" className={`-z-10 object-cover transition-opacity duration-1000 ${id === on ? "opacity-100" : "opacity-0"}`} />
      ))}
      <div className="wrap section">
        <div className="max-w-xl rounded-lg bg-ink p-7 text-white sm:p-10">
          <h2 id="timber-title" className="title">Four woods, no veneer</h2>
          <div role="group" aria-label="Choose a wood" className="mt-8 flex flex-wrap gap-2">
            {ids.map((id) => (
              <button key={id} type="button" aria-pressed={id === on} onClick={() => setOn(id)} className={`min-h-11 rounded-full px-5 font-medium transition-colors duration-300 ${id === on ? "bg-noor text-ink" : "ring-1 ring-inset ring-white/35 hover:bg-white/10"}`}>
                {timbers[id].label}
              </button>
            ))}
          </div>
          <div aria-live="polite">
            <p className="mt-8 min-h-[3.5em] text-xl leading-snug">{t.line}</p>
            <dl className="mt-6 divide-y divide-white/15 border-t border-white/15">
              {([["Colour", t.tone], ["Hardness", t.hardness], ["With age", t.ages], ["Good for", t.suits]] as const).map(([k, v]) => (
                <div key={k} className="grid grid-cols-[6.5rem_1fr] gap-3 py-3">
                  <dt className="text-white/65">{k}</dt>
                  <dd>{v}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </div>
    </section>
  );
}
