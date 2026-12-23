import Image from "next/image";
import Link from "next/link";
import { pieces, rooms } from "@/lib/pieces";

/** Four rooms side by side. The one you point at opens wider. */
export function RoomPanels() {
  return (
    <ul className="flex flex-col gap-3 md:h-[620px] md:flex-row">
      {rooms.map((r) => (
        <li key={r.id} className="group relative h-64 overflow-hidden rounded-lg bg-ink transition-[flex-grow] duration-700 ease-out md:h-auto md:flex-[1_1_0%] md:first:flex-[2_1_0%] md:hover:flex-[2.6_1_0%] md:focus-within:flex-[2.6_1_0%]">
          <Link href={`/collection?room=${r.id}`} className="block h-full text-white focus-visible:-outline-offset-8">
            <Image src={r.image} alt="" fill sizes="(max-width: 768px) 100vw, 55vw" className="object-cover transition-transform duration-1000 ease-out group-hover:scale-105" />
            <span className="absolute inset-0 bg-linear-to-t from-ink/90 via-ink/20 to-transparent" aria-hidden="true" />
            <span className="absolute inset-x-0 bottom-0 p-6">
              <span className="block font-display text-3xl font-semibold tracking-tight">{r.label}</span>
              <span className="mt-1 block text-white/85">{r.line}</span>
              <span className="mt-3 block text-noor">{pieces.filter((p) => p.room === r.id).length} pieces</span>
            </span>
          </Link>
        </li>
      ))}
    </ul>
  );
}
