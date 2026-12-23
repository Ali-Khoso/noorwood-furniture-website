"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";

const steps = [
  { title: "Choose the boards", text: "We lay boards side by side and turn them until the grain agrees. A tabletop starts as an hour of looking.", image: "/images/timber/oak.webp", alt: "Close view of oak grain" },
  { title: "Cut the joints", text: "Mortise, tenon, dovetail. The joint carries the weight, so glue only has to hold it still.", image: "/images/workshop/joint.webp", alt: "Hand holding a chisel over a freshly cut oak joint" },
  { title: "Fit by hand", text: "The last half millimetre comes off with a chisel. We stop when the parts close with a push and a small sigh of air.", image: "/images/workshop/paring.webp", alt: "Chisel paring the shoulder of an oak tenon" },
  { title: "Oil, wait, repeat", text: "Three thin coats of plant oil, a day between each. It dries inside the wood, so scratches can be sanded and oiled away.", image: "/images/workshop/oiled.webp", alt: "Oiled walnut tabletop with the grain running through" },
];

export function MakingSteps() {
  const [on, setOn] = useState(0);
  const refs = useRef<(HTMLLIElement | null)[]>([]);

  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setOn(Number((e.target as HTMLElement).dataset.i))),
      { rootMargin: "-45% 0px -45% 0px" },
    );
    refs.current.forEach((el) => el && io.observe(el));
    return () => io.disconnect();
  }, []);

  return (
    <div className="grid gap-10 lg:grid-cols-2 lg:gap-20">
      <div className="hidden lg:block">
        <div className="sticky top-28 aspect-[4/5] max-h-[calc(100svh-9rem)] w-full overflow-hidden rounded-lg bg-mist">
          {steps.map((s, i) => (
            <Image key={s.title} src={s.image} alt={i === on ? s.alt : ""} fill sizes="50vw" className={`object-cover transition-opacity duration-700 ${i === on ? "opacity-100" : "opacity-0"}`} />
          ))}
        </div>
      </div>
      <ol>
        {steps.map((s, i) => (
          <li key={s.title} data-i={i} ref={(el) => { refs.current[i] = el; }} className="flex flex-col justify-center border-t border-line py-10 first:border-t-0 first:pt-0 lg:min-h-[62svh] lg:border-0 lg:py-0">
            <div className="relative mb-6 aspect-[3/2] overflow-hidden rounded-lg lg:hidden">
              <Image src={s.image} alt={s.alt} fill sizes="100vw" className="object-cover" />
            </div>
            <p className="font-display text-lg font-semibold text-moss">Step {i + 1}</p>
            <h3 className="mt-2 text-3xl md:text-5xl">{s.title}</h3>
            <p className="mt-4 max-w-md text-lg text-moss">{s.text}</p>
          </li>
        ))}
      </ol>
    </div>
  );
}
