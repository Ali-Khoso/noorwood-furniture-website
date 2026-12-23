import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Configurator } from "@/components/Configurator";
import { Gallery } from "@/components/Gallery";
import { LightRoom } from "@/components/LightRoom";
import { PieceCard } from "@/components/PieceCard";
import { getPiece, pieceImages, pieces, rooms } from "@/lib/pieces";

type Props = { params: Promise<{ slug: string }> };

export const generateStaticParams = () => pieces.map(({ slug }) => ({ slug }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const piece = getPiece((await params).slug);
  if (!piece) return {};
  return { title: `${piece.name} ${piece.kind.toLowerCase()}`, description: piece.text, openGraph: { images: [pieceImages(piece).room] } };
}

export default async function PiecePage({ params }: Props) {
  const piece = getPiece((await params).slug);
  if (!piece) notFound();
  const img = pieceImages(piece);
  const room = rooms.find((r) => r.id === piece.room)!;
  const related = [...pieces.filter((p) => p.room === piece.room), ...pieces].filter((p, i, a) => p.slug !== piece.slug && a.indexOf(p) === i).slice(0, 3);

  return (
    <>
      <div className="h-19 bg-ink" />
      <section className="wrap pb-20 pt-8 md:pb-28">
        <nav aria-label="Breadcrumb" className="mb-6 text-moss">
          <Link href="/collection" className="inline-block py-2 underline underline-offset-4 hover:text-ink">Collection</Link>
          <span aria-hidden="true"> / </span>
          <Link href={`/collection?room=${room.id}`} className="inline-block py-2 underline underline-offset-4 hover:text-ink">{room.label}</Link>
        </nav>
        <div className="grid gap-10 lg:grid-cols-[1.4fr_1fr] lg:gap-16">
          <Gallery name={`${piece.name} ${piece.kind.toLowerCase()}`} images={[{ src: img.room, label: "in a room" }, { src: img.cut, label: "on its own", cut: true }, ...img.details.map((src, i) => ({ src, label: `view ${i + 3}` }))]} />
          <div>
            <h1 className="text-[clamp(3rem,6vw,5rem)]">{piece.name}</h1>
            <p className="mt-2 text-lg">{piece.kind}</p>
            <p className="mt-5 text-lg text-moss">{piece.text}</p>
            <p className="mt-3 text-moss">The name: {piece.meaning}.</p>
            <Configurator piece={piece} />
          </div>
        </div>
      </section>

      <LightRoom src={img.room} alt={`${piece.name} in a furnished room`} className="min-h-[88svh]" position="50% 65%" scrim="bg-linear-to-t from-ink/85 via-transparent to-ink/75">
        <div className="wrap pt-14"><h2 className="title max-w-xl">See it at your hour</h2></div>
      </LightRoom>

      <section className="section bg-mist">
        <div className="wrap grid gap-12 md:grid-cols-2">
          <div>
            <h2 className="text-3xl md:text-4xl">How it is built</h2>
            <ul className="mt-6 divide-y divide-line border-y border-line text-lg">{piece.build.map((b) => <li key={b} className="py-4">{b}</li>)}</ul>
          </div>
          <div>
            <h2 className="text-3xl md:text-4xl">Living with it</h2>
            <p className="mt-6 max-w-md text-lg text-moss">Wipe with a damp cloth and dry it. Oil it once a year with the small tin we send along. Keep it a hand’s width from heaters.</p>
            <p className="mt-4"><Link href="/timber#care" className="font-medium underline decoration-noor decoration-2 underline-offset-[7px]">Full care guide</Link></p>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <h2 className="title mb-10">Goes well with</h2>
          <ul className="grid gap-x-6 gap-y-14 sm:grid-cols-2 lg:grid-cols-3">{related.map((p) => <li key={p.slug}><PieceCard piece={p} /></li>)}</ul>
        </div>
      </section>
    </>
  );
}
