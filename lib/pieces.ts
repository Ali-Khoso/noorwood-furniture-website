export type Room = "dining" | "living" | "bedroom" | "work";
export type Timber = "walnut" | "oak" | "sheesham" | "ash";

export const rooms: { id: Room; label: string; line: string; image: string }[] = [
  { id: "dining", label: "Dining", line: "Tables that seat one more", image: "/images/scenes/long-table.webp" },
  { id: "living", label: "Living", line: "Low tables and long sideboards", image: "/images/pieces/shatranj-sideboard-room.webp" },
  { id: "bedroom", label: "Bedroom", line: "Beds, bedsides and drawers", image: "/images/pieces/subah-bed-room.webp" },
  { id: "work", label: "Work", line: "Desks for one quiet corner", image: "/images/pieces/safar-desk-room.webp" },
];

export const timbers: Record<
  Timber,
  { label: string; image: string; factor: number; tone: string; hardness: string; ages: string; suits: string; line: string }
> = {
  walnut: {
    label: "Walnut",
    image: "/images/timber/walnut.webp",
    factor: 1.3,
    line: "Dark, calm and even. It is the wood people touch first.",
    tone: "Deep brown with fine dark lines",
    hardness: "Medium. Takes a soft edge well",
    ages: "Lightens a little and turns warmer",
    suits: "Sideboards, desks, dining tables",
  },
  oak: {
    label: "Oak",
    image: "/images/timber/oak.webp",
    factor: 1.1,
    line: "Open grain you can feel with your hand, and strong enough for daily use.",
    tone: "Honey, with bold arched grain",
    hardness: "Hard. Shrugs off family dinners",
    ages: "Deepens slowly to amber",
    suits: "Large tables, beds, benches",
  },
  sheesham: {
    label: "Sheesham",
    image: "/images/timber/sheesham.webp",
    factor: 1,
    line: "The wood of Punjab. No two boards agree on a pattern.",
    tone: "Gold to red-brown, with moving stripes",
    hardness: "Very hard and naturally oily",
    ages: "Darkens and evens out",
    suits: "Cabinets, bedsides, carved work",
  },
  ash: {
    label: "Ash",
    image: "/images/timber/ash.webp",
    factor: 1.05,
    line: "Pale and springy. It bends where other woods would break.",
    tone: "Straw, with long, clear lines",
    hardness: "Hard and flexible",
    ages: "Moves from pale to soft gold",
    suits: "Chairs, stools, bent parts",
  },
};

export interface Piece {
  slug: string;
  name: string;
  /** What the name means */
  meaning: string;
  kind: string;
  room: Room;
  /** The timber in the photographs */
  timber: Timber;
  /** Price in PKR for the first size, in the photographed timber */
  price: number;
  sizes: { label: string; factor: number }[];
  weeks: string;
  text: string;
  build: string[];
  details: number;
}

const p = (piece: Omit<Piece, "details">, details = 2): Piece => ({ ...piece, details });

export const pieces: Piece[] = [
  p({
    slug: "ravi-table", name: "Ravi", meaning: "after the river that runs past Lahore", kind: "Trestle dining table", room: "dining", timber: "oak", price: 285000,
    sizes: [{ label: "180 × 95 cm, seats 6", factor: 1 }, { label: "220 × 100 cm, seats 8", factor: 1.2 }, { label: "260 × 100 cm, seats 10", factor: 1.42 }],
    weeks: "7 to 9", text: "A wide plank top on angled trestles. The legs sit well inside the edge, so nobody ends up straddling one.",
    build: ["Solid plank top, 40 mm thick", "Trestles joined with wedged tenons", "Hidden centre leaf on the two larger sizes"],
  }),
  p({
    slug: "jhelum-table", name: "Jhelum", meaning: "after the river, for its crossing currents", kind: "Round dining table", room: "dining", timber: "oak", price: 178000,
    sizes: [{ label: "110 cm, seats 4", factor: 1 }, { label: "130 cm, seats 5", factor: 1.2 }, { label: "150 cm, seats 6", factor: 1.4 }],
    weeks: "6 to 8", text: "Three legs cross once in the middle and hold a round top. Chairs slide in from any side.",
    build: ["Crossed legs, locked with a three-way joint", "Top edge shaved thin underneath", "Adjustable feet for uneven floors"],
  }),
  p({
    slug: "mehfil-table", name: "Mehfil", meaning: "a gathering of friends", kind: "Extending dining table", room: "dining", timber: "walnut", price: 340000,
    sizes: [{ label: "150 to 210 cm, seats 6 to 8", factor: 1 }, { label: "180 to 240 cm, seats 8 to 10", factor: 1.18 }],
    weeks: "8 to 10", text: "Small on weekdays, long on Eid. The leaf is cut from the same boards as the top, so the grain runs through.",
    build: ["Two-part top with a matching leaf", "Splayed legs with a carved shoulder", "Wooden slides, waxed by hand"],
  }),
  p({
    slug: "hunza-table", name: "Hunza", meaning: "after the valley and its cut peaks", kind: "Pedestal table", room: "dining", timber: "oak", price: 215000,
    sizes: [{ label: "120 cm, seats 4", factor: 1 }, { label: "140 cm, seats 6", factor: 1.22 }],
    weeks: "7 to 9", text: "A six-sided top on a faceted base. The base is built from tapered staves, like a barrel standing still.",
    build: ["Base of tapered staves, glued in the round", "Top with a soft under-bevel", "Weighted foot so it never tips"],
  }),
  p({
    slug: "sehan-chair", name: "Sehan", meaning: "the open courtyard of a home", kind: "Cane armchair", room: "dining", timber: "ash", price: 62000,
    sizes: [{ label: "One chair", factor: 1 }, { label: "Set of 4", factor: 3.8 }, { label: "Set of 6", factor: 5.6 }],
    weeks: "5 to 7", text: "A light frame with hand-woven cane, so air moves through the back on hot afternoons.",
    build: ["Cane woven in the six-way pattern", "Curved back rail cut from one board", "Cane can be rewoven by us at any time"],
  }),
  p({
    slug: "chai-stool", name: "Chai", meaning: "you know this one", kind: "Counter stool", room: "dining", timber: "ash", price: 34000,
    sizes: [{ label: "65 cm, counter height", factor: 1 }, { label: "75 cm, bar height", factor: 1.08 }],
    weeks: "4 to 5", text: "A scooped seat, four round legs and one low rail that is exactly where your foot looks for it.",
    build: ["Seat hollowed from solid wood", "Legs wedged through the seat", "Foot rail set for a relaxed knee"],
  }),
  p({
    slug: "shatranj-sideboard", name: "Shatranj", meaning: "chess", kind: "Sideboard", room: "living", timber: "oak", price: 268000,
    sizes: [{ label: "140 cm", factor: 1 }, { label: "180 cm", factor: 1.24 }],
    weeks: "8 to 10", text: "Each square on the doors is a separate block with its grain turned. Light catches every second one.",
    build: ["Doors laid block by block", "Three drawers with dovetailed corners", "Cable gap behind the middle shelf"],
  }),
  p({
    slug: "shaam-sideboard", name: "Shaam", meaning: "evening", kind: "Sideboard", room: "living", timber: "walnut", price: 295000,
    sizes: [{ label: "140 cm", factor: 1 }, { label: "180 cm", factor: 1.24 }],
    weeks: "8 to 10", text: "A quiet front with a gentle inward curve and five small brass knobs. Made for the wall everyone sees.",
    build: ["Curved front rail", "Five drawers with dovetailed corners", "Solid brass knobs"],
  }),
  p({
    slug: "chitral-cabinet", name: "Chitral", meaning: "after the carved doors of the north", kind: "Carved cabinet", room: "living", timber: "sheesham", price: 198000,
    sizes: [{ label: "75 cm wide", factor: 1 }, { label: "95 cm wide", factor: 1.25 }],
    weeks: "7 to 9", text: "Overlapping carved scales across two doors. Plain inside, because the outside has said enough.",
    build: ["Door faces carved by hand", "One adjustable shelf", "Soft-close hinges"],
  }),
  p({
    slug: "tanna-table", name: "Tanna", meaning: "the trunk of a tree", kind: "Coffee table", room: "living", timber: "oak", price: 146000,
    sizes: [{ label: "90 cm", factor: 1 }, { label: "110 cm", factor: 1.22 }],
    weeks: "6 to 8", text: "A drum with four openings carved through it. Books go inside, feet go wherever they like.",
    build: ["Built up from solid staves", "Openings shaped by hand", "Hidden felt feet"],
  }),
  p({
    slug: "pahaar-block", name: "Pahaar", meaning: "mountain", kind: "Side table", room: "living", timber: "sheesham", price: 48000,
    sizes: [{ label: "40 cm wide", factor: 1 }],
    weeks: "3 to 4", text: "A faceted block that looks different from each side. Use it as a table, a plinth or an extra seat.",
    build: ["Hollow core, so one person can move it", "Faces cut at five angles", "Oiled on every side"],
  }),
  p({
    slug: "manzar-console", name: "Manzar", meaning: "a view", kind: "Media console", room: "living", timber: "oak", price: 232000,
    sizes: [{ label: "160 cm", factor: 1 }, { label: "200 cm", factor: 1.24 }],
    weeks: "7 to 9", text: "Three open bays above three woven-front drawers. Wires leave through the back, out of the view.",
    build: ["Cane-fronted drawers let remotes work", "Cable exits in each bay", "Raised feet for easy sweeping"],
  }),
  p({
    slug: "subah-bed", name: "Subah", meaning: "morning", kind: "Bed", room: "bedroom", timber: "oak", price: 310000,
    sizes: [{ label: "Queen, 153 × 203 cm", factor: 1 }, { label: "King, 183 × 203 cm", factor: 1.15 }],
    weeks: "8 to 10", text: "The headboard boards meet in a wide chevron, like first light coming over a wall.",
    build: ["Chevron headboard in solid boards", "Slatted base included", "Bolts together without tools showing"],
  }, 1),
  p({
    slug: "raat-nightstand", name: "Raat", meaning: "night", kind: "Bedside table", room: "bedroom", timber: "sheesham", price: 58000,
    sizes: [{ label: "One", factor: 1 }, { label: "Pair", factor: 1.9 }],
    weeks: "4 to 6", text: "Two deep drawers with a finger lip instead of handles. Nothing to catch a sleeve in the dark.",
    build: ["Dovetailed drawers", "Tapered legs, joined into the frame", "Matched grain if you order a pair"],
  }),
  p({
    slug: "swat-dresser", name: "Swat", meaning: "after the valley of walnut trees", kind: "Dresser", room: "bedroom", timber: "walnut", price: 325000,
    sizes: [{ label: "150 cm, 6 drawers", factor: 1 }, { label: "110 cm, 4 drawers", factor: 0.8 }],
    weeks: "8 to 10", text: "Six drawers cut from one run of boards, so the grain flows across the whole front.",
    build: ["Continuous grain across the drawers", "Solid wood drawer boxes", "Small brass knobs"],
  }),
  p({
    slug: "likhai-desk", name: "Likhai", meaning: "handwriting", kind: "Writing desk", room: "work", timber: "walnut", price: 142000,
    sizes: [{ label: "100 cm", factor: 1 }, { label: "120 cm", factor: 1.14 }],
    weeks: "5 to 7", text: "Two shallow drawers and a clear top. Enough desk for a laptop, a notebook and one cup.",
    build: ["Two dovetailed drawers", "Round tapered legs", "Cable notch at the back edge"],
  }),
  p({
    slug: "safar-desk", name: "Safar", meaning: "a journey", kind: "Curved desk", room: "work", timber: "walnut", price: 186000,
    sizes: [{ label: "125 cm", factor: 1 }, { label: "150 cm", factor: 1.18 }],
    weeks: "6 to 8", text: "A low wall curves around the back of the desk and stops pens from leaving on their own.",
    build: ["Back wall bent from thin layers", "Slim centre drawer", "Room underneath for a drawer unit"],
  }),
  p({
    slug: "baithak-chair", name: "Baithak", meaning: "the sitting room where guests are received", kind: "Armchair", room: "work", timber: "oak", price: 68000,
    sizes: [{ label: "One chair", factor: 1 }, { label: "Pair", factor: 1.95 }, { label: "Set of 6", factor: 5.6 }],
    weeks: "5 to 7", text: "One curved rail forms the back and both arms. It works at a desk, a dining table or alone by a window.",
    build: ["Shaped back rail in three joined parts", "Dished solid seat", "Finger joints left visible"],
  }),
];

export const getPiece = (slug: string) => pieces.find((x) => x.slug === slug);

export const pieceImages = (x: Piece) => ({
  cut: `/images/pieces/${x.slug}-cut.webp`,
  room: `/images/pieces/${x.slug}-room.webp`,
  details: Array.from({ length: x.details }, (_, i) => `/images/pieces/${x.slug}-${i + 1}.webp`),
});

/** Estimate for a size and timber, rounded to the nearest 500. */
export function estimate(x: Piece, size: number, timber: Timber) {
  const raw = x.price * x.sizes[size].factor * (timbers[timber].factor / timbers[x.timber].factor);
  return Math.round(raw / 500) * 500;
}

export const rupees = (n: number) => `Rs ${n.toLocaleString("en-US")}`;
