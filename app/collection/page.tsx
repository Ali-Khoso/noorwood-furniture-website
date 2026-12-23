import type { Metadata } from "next";
import { Suspense } from "react";
import { CollectionGrid } from "@/components/CollectionGrid";
import { PageHero } from "@/components/PageHero";
import { PieceCard } from "@/components/PieceCard";
import { pieces } from "@/lib/pieces";

export const metadata: Metadata = { title: "Collection", description: "Eighteen solid wood pieces for dining, living, bedroom and work. Each one is made to your size." };

export default function CollectionPage() {
  return (
    <>
      <PageHero title="Eighteen pieces, any size" text="Pick a shape you like. We change the length, the height and the wood until it belongs in your room." image="/images/pieces/shaam-sideboard-room.webp" alt="Walnut sideboard against a dark panelled wall" position="50% 45%" />
      <section className="section" aria-label="All pieces">
        <div className="wrap">
          <Suspense fallback={<ul className="grid gap-x-6 gap-y-14 sm:grid-cols-2 lg:grid-cols-3">{pieces.map((p) => <li key={p.slug}><PieceCard piece={p} /></li>)}</ul>}>
            <CollectionGrid />
          </Suspense>
        </div>
      </section>
    </>
  );
}
