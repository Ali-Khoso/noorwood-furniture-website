import type { Metadata } from "next";
import Image from "next/image";
import { Suspense } from "react";
import { EnquiryForm } from "@/components/EnquiryForm";
import { site } from "@/lib/site";

export const metadata: Metadata = { title: "Order a piece", description: "Tell us about your room and we reply with a drawing and a price." };

export default function ContactPage() {
  return (
    <>
      <div className="h-19 bg-ink" />
      <section className="wrap grid gap-12 py-14 md:py-20 lg:grid-cols-[1.3fr_1fr] lg:gap-20">
        <div>
          <h1 className="text-[clamp(2.6rem,5.6vw,4.8rem)]">Tell us about the room</h1>
          <p className="mt-5 max-w-xl text-lg text-moss">Rough numbers are fine. We come back with questions, then a drawing, then a price. You owe nothing until you approve the drawing.</p>
          <div className="mt-10"><Suspense fallback={<p className="text-moss">Loading the form…</p>}><EnquiryForm /></Suspense></div>
        </div>
        <aside className="lg:sticky lg:top-28 lg:self-start">
          <div className="relative aspect-[4/5] overflow-hidden rounded-lg lg:max-h-[56svh] lg:w-full"><Image src="/images/pieces/baithak-chair-room.webp" alt="Oak armchair beside a tall window" fill preload sizes="(max-width: 1024px) 100vw, 40vw" className="object-cover object-left" /></div>
          <h2 className="mt-7 text-2xl">Prefer to write yourself?</h2>
          <p className="mt-2"><a className="break-all underline decoration-noor decoration-2 underline-offset-[6px]" href={`mailto:${site.email}`}>{site.email}</a></p>
          <p className="mt-2 text-moss">{site.city}. Workshop visits by appointment.</p>
        </aside>
      </section>
    </>
  );
}
