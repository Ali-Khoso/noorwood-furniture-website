import Image from "next/image";
import { Button, TextLink } from "@/components/Button";
import { Closing } from "@/components/Closing";
import { LightRoom } from "@/components/LightRoom";
import { MakingSteps } from "@/components/MakingSteps";
import { PieceCard } from "@/components/PieceCard";
import { RoomPanels } from "@/components/RoomPanels";
import { TimberPicker } from "@/components/TimberPicker";
import { getPiece } from "@/lib/pieces";

const featured = ["shatranj-sideboard", "baithak-chair", "tanna-table", "jhelum-table", "raat-nightstand", "safar-desk"].map((s) => getPiece(s)!);

export default function Home() {
  return (
    <>
      <LightRoom
        sweep
        src="/images/scenes/dark-dining.webp"
        alt="Walnut dining table set for guests in a dark panelled room"
        position="60% 60%"
        className="min-h-svh"
        scrim="bg-linear-to-b from-ink/80 via-ink/50 to-ink/35 md:bg-linear-to-r md:from-ink/85 md:via-ink/45 md:to-ink/5"
      >
        <div className="wrap pb-12 pt-32 md:pt-[22svh]">
          <h1 className="max-w-3xl text-[clamp(2.9rem,7.4vw,6.6rem)]">Wood that waits for the light</h1>
          <p className="mt-6 max-w-md text-lg text-white/90">Tables, beds and storage in solid walnut, oak, sheesham and ash. Made by hand in Lahore, to the size of your room.</p>
          <div className="mt-9 flex flex-wrap gap-3">
            <Button href="/collection">See the collection</Button>
            <Button href="/contact" tone="ghost">Order to size</Button>
          </div>
        </div>
      </LightRoom>

      <section className="section">
        <div className="wrap grid items-center gap-12 lg:grid-cols-[1.25fr_1fr] lg:gap-20">
          <div className="rise">
            <h2 className="title">Noor means light. It is the first thing we check.</h2>
            <p className="mt-6 max-w-xl text-lg text-moss">The same table is pale at breakfast and nearly red by sunset. So before we pick your boards, we ask which way your windows face.</p>
            <div className="mt-6"><TextLink href="/workshop">Visit the workshop</TextLink></div>
          </div>
          <div className="relative aspect-[5/4] overflow-hidden rounded-lg">
            <Image src="/images/workshop/hands.webp" alt="Maker trimming a joint on a workbench" fill sizes="(max-width: 1024px) 100vw, 45vw" className="drift object-cover" />
          </div>
        </div>
      </section>

      <section className="bg-mist section" aria-labelledby="rooms-title">
        <div className="wrap">
          <h2 id="rooms-title" className="title rise mb-10">Start with a room</h2>
          <RoomPanels />
        </div>
      </section>

      <section className="section" aria-labelledby="pieces-title">
        <div className="wrap">
          <div className="mb-12 flex flex-wrap items-end justify-between gap-5">
            <h2 id="pieces-title" className="title rise max-w-2xl">Six pieces to start with</h2>
            <TextLink href="/collection">All 18 pieces</TextLink>
          </div>
          <ul className="grid gap-x-6 gap-y-14 sm:grid-cols-2 lg:grid-cols-3">
            {featured.map((p) => <li key={p.slug}><PieceCard piece={p} /></li>)}
          </ul>
        </div>
      </section>

      <TimberPicker />

      <section className="section" aria-labelledby="making-title">
        <div className="wrap">
          <h2 id="making-title" className="title mb-14 max-w-3xl">From rough board to your room</h2>
          <MakingSteps />
        </div>
      </section>

      <Closing />
    </>
  );
}
