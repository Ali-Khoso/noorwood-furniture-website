import Image from "next/image";
import { Button } from "./Button";

export function Closing() {
  return (
    <section className="relative isolate overflow-hidden bg-ink text-white">
      <Image src="/images/pieces/likhai-desk-room.webp" alt="Walnut writing desk under a dark window" fill sizes="100vw" className="drift -z-20 object-cover object-[50%_36%]" />
      <div className="absolute inset-0 -z-10 bg-linear-to-r from-ink via-ink/75 to-ink/25" aria-hidden="true" />
      <div className="wrap section">
        <h2 className="title max-w-2xl">Have a corner that nothing fits?</h2>
        <p className="mt-5 max-w-lg text-lg text-white/85">Send us the measurements and a photo of the room. We reply with a drawing and a price before any wood is cut.</p>
        <div className="mt-9"><Button href="/contact">Start a custom piece</Button></div>
      </div>
    </section>
  );
}
