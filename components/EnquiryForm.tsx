"use client";

import { useSearchParams } from "next/navigation";
import { useState } from "react";
import { type Timber, estimate, getPiece, pieces, rupees, timbers } from "@/lib/pieces";
import { site } from "@/lib/site";

const field = "mt-2 block w-full rounded-lg border border-line bg-white px-4 py-3 focus-visible:outline-2 focus-visible:outline-offset-2";

/**
 * Builds the enquiry as an email in the visitor's own mail app, so the site
 * needs no server. Swap `send` for a fetch() to your form service when ready.
 */
function Form({ params }: { params: URLSearchParams }) {
  const [slug, setSlug] = useState(getPiece(params.get("piece") ?? "")?.slug ?? "");
  const piece = getPiece(slug);
  const startSize = Number(params.get("size"));
  const [size, setSize] = useState(piece?.sizes[startSize] ? startSize : 0);
  const startTimber = params.get("timber");
  const [timber, setTimber] = useState<Timber>(startTimber && startTimber in timbers ? (startTimber as Timber) : "oak");
  const [draft, setDraft] = useState("");
  const [copied, setCopied] = useState(false);

  function send(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const body = [
      `Name: ${data.get("name")}`,
      `Email: ${data.get("email")}`,
      `Piece: ${piece ? `${piece.name} ${piece.kind.toLowerCase()}, ${piece.sizes[size].label}` : "Custom piece"}`,
      `Wood: ${timbers[timber].label}`,
      ...(piece ? [`Estimate shown: ${rupees(estimate(piece, size, timber))}`] : []),
      "",
      String(data.get("message")),
    ].join("\n");
    setDraft(body);
    setCopied(false);
    const subject = piece ? `Enquiry: ${piece.name}` : "Enquiry: custom piece";
    window.location.assign(`mailto:${site.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`);
  }

  return (
    <form onSubmit={send} className="grid gap-6 sm:grid-cols-2">
      <label className="font-medium">Your name<input name="name" required autoComplete="name" className={field} /></label>
      <label className="font-medium">Email<input name="email" type="email" required autoComplete="email" className={field} /></label>
      <label className="font-medium">Piece
        <select value={slug} onChange={(e) => { setSlug(e.target.value); setSize(0); }} className={field}>
          <option value="">Something custom</option>
          {pieces.map((p) => <option key={p.slug} value={p.slug}>{p.name}, {p.kind.toLowerCase()}</option>)}
        </select>
      </label>
      <label className="font-medium">Wood
        <select value={timber} onChange={(e) => setTimber(e.target.value as Timber)} className={field}>
          {(Object.keys(timbers) as Timber[]).map((t) => <option key={t} value={t}>{timbers[t].label}</option>)}
        </select>
      </label>
      {piece && (
        <div className="grid gap-4 rounded-lg bg-mist p-5 sm:col-span-2 sm:grid-cols-[1fr_auto] sm:items-end">
          <label className="font-medium">Size
            <select value={size} onChange={(e) => setSize(Number(e.target.value))} className={field}>
              {piece.sizes.map((s, i) => <option key={s.label} value={i}>{s.label}</option>)}
            </select>
          </label>
          <p className="sm:text-right"><span className="block text-moss">Estimate</span><span className="font-display text-3xl font-semibold tabular-nums">{rupees(estimate(piece, size, timber))}</span></p>
        </div>
      )}
      <label className="font-medium sm:col-span-2">About the room
        <textarea name="message" required rows={5} placeholder="Wall length, door width, who will use it" className={`${field} placeholder:text-moss`} />
      </label>
      <div className="sm:col-span-2">
        <button type="submit" className="min-h-12 rounded-full bg-ink px-7 font-medium text-white transition-colors duration-300 hover:bg-pine">Write the email</button>
        <p className="mt-3 text-moss">This opens your mail app with everything filled in, so you can attach photos.</p>
      </div>
      {draft && (
        <div role="status" className="rounded-lg border border-line p-5 sm:col-span-2">
          <p className="font-medium">Mail app didn’t open? Copy this and send it to {site.email}.</p>
          <pre className="mt-3 whitespace-pre-wrap font-sans text-moss">{draft}</pre>
          <button type="button" className="mt-3 min-h-11 font-medium underline decoration-noor decoration-2 underline-offset-[7px]" onClick={() => navigator.clipboard.writeText(draft).then(() => setCopied(true), () => setCopied(false))}>{copied ? "Copied" : "Copy the message"}</button>
        </div>
      )}
    </form>
  );
}

/** Starts fresh whenever the visitor arrives from a different piece. */
export function EnquiryForm() {
  const params = useSearchParams();
  return <Form key={params.toString()} params={params} />;
}
