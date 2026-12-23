import type { Metadata } from "next";
import Image from "next/image";
import { Closing } from "@/components/Closing";
import { MakingSteps } from "@/components/MakingSteps";
import { PageHero } from "@/components/PageHero";

export const metadata: Metadata = { title: "Workshop", description: "How Noorwood furniture is made: chosen boards, cut joints, hand fitting and plant oil." };

const promises = [
  ["One maker per piece", "The person who chooses your boards also fits the last drawer, then signs underneath."],
  ["Solid wood throughout", "Backs, drawer bottoms and shelves too. If a part breaks, it can be repaired, not replaced."],
  ["Nothing wasted quietly", "Offcuts become stools and sample blocks. Shavings go to a neighbour who keeps hens."],
];

export default function WorkshopPage() {
  return (
    <>
      <PageHero title="A bench, good light and time" text="Noorwood is a small workshop. We take on a few pieces at once and finish them before we start more." image="/images/workshop/bench.webp" alt="Old wooden workbench with planes and mallets beside a window" />
      <section className="section">
        <div className="wrap">
          <h2 className="title mb-14 max-w-3xl">What happens after you say yes</h2>
          <MakingSteps />
        </div>
      </section>
      <section className="bg-pine text-white section">
        <div className="wrap grid gap-12 lg:grid-cols-[1fr_1.1fr] lg:gap-20">
          <div className="grid grid-cols-2 gap-3 self-start">
            <div className="relative col-span-2 aspect-[3/2] overflow-hidden rounded-lg"><Image src="/images/workshop/old-shop.webp" alt="Workshop filled with chairs, clamps and hand tools" fill sizes="(max-width: 1024px) 100vw, 45vw" className="object-cover" /></div>
            <div className="relative aspect-square overflow-hidden rounded-lg"><Image src="/images/workshop/chisel.webp" alt="Mortise chisel with a turned handle" fill sizes="25vw" className="object-cover" /></div>
            <div className="relative aspect-square overflow-hidden rounded-lg"><Image src="/images/workshop/shavings.webp" alt="Heap of pale wood shavings" fill sizes="25vw" className="object-cover" /></div>
          </div>
          <div>
            <h2 className="title">Three things we don’t bend on</h2>
            <dl className="mt-10 divide-y divide-white/20 border-t border-white/20">
              {promises.map(([t, d]) => <div key={t} className="py-7"><dt className="font-display text-2xl font-semibold tracking-tight">{t}</dt><dd className="mt-2 max-w-md text-lg text-white/80">{d}</dd></div>)}
            </dl>
          </div>
        </div>
      </section>
      <Closing />
    </>
  );
}
