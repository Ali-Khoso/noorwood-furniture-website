"use client";

import { useRouter, useSearchParams } from "next/navigation";
import { type Room, type Timber, pieces, rooms, timbers } from "@/lib/pieces";
import { PieceCard } from "./PieceCard";

const timberIds = Object.keys(timbers) as Timber[];

/** Room and timber filters live in the address, so a filtered view can be shared. */
export function CollectionGrid() {
  const params = useSearchParams();
  const router = useRouter();
  const room = rooms.find((r) => r.id === params.get("room"))?.id;
  const timber = timberIds.find((t) => t === params.get("timber"));

  const set = (next: { room?: Room; timber?: Timber }) => {
    const q = new URLSearchParams();
    if (next.room) q.set("room", next.room);
    if (next.timber) q.set("timber", next.timber);
    router.replace(q.size ? `/collection?${q}` : "/collection", { scroll: false });
  };

  const list = pieces.filter((p) => (!room || p.room === room) && (!timber || p.timber === timber));
  const chip = (on: boolean) => `min-h-11 rounded-full px-5 font-medium transition-colors duration-300 ${on ? "bg-ink text-white" : "ring-1 ring-inset ring-line hover:bg-mist"}`;

  return (
    <>
      <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
        <div role="group" aria-label="Filter by room" className="flex flex-wrap gap-2">
          <button type="button" className={chip(!room)} aria-pressed={!room} onClick={() => set({ timber })}>All rooms</button>
          {rooms.map((r) => (
            <button key={r.id} type="button" className={chip(room === r.id)} aria-pressed={room === r.id} onClick={() => set({ room: r.id, timber })}>{r.label}</button>
          ))}
        </div>
        <label className="flex items-center gap-3">
          <span className="text-moss">Shown in</span>
          <select value={timber ?? ""} onChange={(e) => set({ room, timber: (e.target.value || undefined) as Timber | undefined })} className="h-11 rounded-full border border-line bg-white px-4 font-medium">
            <option value="">any wood</option>
            {timberIds.map((t) => <option key={t} value={t}>{timbers[t].label}</option>)}
          </select>
        </label>
      </div>
      <p className="mt-8 text-moss" role="status">{list.length === 1 ? "1 piece" : `${list.length} pieces`}</p>
      {list.length ? (
        <ul className="mt-6 grid gap-x-6 gap-y-14 sm:grid-cols-2 lg:grid-cols-3">
          {list.map((p) => <li key={p.slug}><PieceCard piece={p} /></li>)}
        </ul>
      ) : (
        <div className="mt-6 rounded-lg bg-mist p-10">
          <p className="max-w-md text-lg">Nothing is photographed in that wood for this room yet. Every piece can still be made in it.</p>
          <button type="button" className="mt-5 min-h-11 font-medium underline decoration-noor decoration-2 underline-offset-[7px]" onClick={() => set({ room })}>Show every wood</button>
        </div>
      )}
    </>
  );
}
