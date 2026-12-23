import type { Metadata } from "next";
import { Closing } from "@/components/Closing";
import { PageHero } from "@/components/PageHero";
import { TimberPicker } from "@/components/TimberPicker";

export const metadata: Metadata = { title: "Timber and care", description: "Compare walnut, oak, sheesham and ash, and learn how to look after oiled wood." };

const care = [
  ["Every day", "Wipe along the grain with a soft, damp cloth, then a dry one. Skip sprays with silicone or bleach."],
  ["A water ring", "Leave it a day. If it stays, rub a little oil over it with a cloth and it usually fades."],
  ["A scratch", "Sand lightly along the grain with fine paper, then oil the spot. Repeat until it blends in."],
  ["Once a year", "Wash, let it dry overnight, then rub in one thin coat of oil. Wipe off what the wood does not drink."],
  ["Summer and monsoon", "Solid wood widens a little in humid months and shrinks in dry ones. Our joints leave room for that."],
];

export default function TimberPage() {
  return (
    <>
      <PageHero title="Pick the wood before the shape" text="Each wood has its own colour, weight and way of growing old. Compare them here, then ask us for samples." image="/images/pieces/chitral-cabinet-room.webp" alt="Carved sheesham cabinet beside a white brick wall" position="50% 70%" />
      <TimberPicker />
      <section id="care" className="section">
        <div className="wrap grid gap-10 lg:grid-cols-[1fr_1.4fr] lg:gap-20">
          <h2 className="title">Looking after oiled wood</h2>
          <dl className="divide-y divide-line border-y border-line">
            {care.map(([t, d]) => <div key={t} className="grid gap-2 py-7 sm:grid-cols-[12rem_1fr] sm:gap-6"><dt className="font-display text-xl font-semibold tracking-tight">{t}</dt><dd className="text-lg text-moss">{d}</dd></div>)}
          </dl>
        </div>
      </section>
      <Closing />
    </>
  );
}
