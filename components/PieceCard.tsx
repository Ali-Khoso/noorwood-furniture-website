import Image from "next/image";
import Link from "next/link";
import { type Piece, pieceImages, rupees, timbers } from "@/lib/pieces";

export function PieceCard({ piece, sizes = "(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw" }: { piece: Piece; sizes?: string }) {
  const img = pieceImages(piece);
  return (
    <Link href={`/collection/${piece.slug}`} className="group block">
      <div className="relative aspect-square overflow-hidden rounded-lg bg-mist sm:aspect-[4/5]">
        <Image src={img.cut} alt={`${piece.name} ${piece.kind.toLowerCase()} in ${timbers[piece.timber].label.toLowerCase()}`} fill sizes={sizes} className="object-contain p-[9%] mix-blend-multiply" />
        <Image src={img.room} alt="" fill sizes={sizes} className="object-cover opacity-0 transition-opacity duration-700 group-hover:opacity-100 group-focus-visible:opacity-100" />
      </div>
      <div className="mt-4 flex items-baseline justify-between gap-4">
        <h3 className="text-2xl">{piece.name}</h3>
        <p className="shrink-0 tabular-nums">from {rupees(lowest(piece))}</p>
      </div>
      <p className="mt-1 text-moss">{piece.kind}, shown in {timbers[piece.timber].label.toLowerCase()}</p>
    </Link>
  );
}

const lowest = (x: Piece) => {
  const size = Math.min(...x.sizes.map((s) => s.factor));
  const wood = Math.min(...Object.values(timbers).map((t) => t.factor)) / timbers[x.timber].factor;
  return Math.round((x.price * size * wood) / 500) * 500;
};
