/** Studio details. Replace the email and city with real ones before launch. */
export const site = {
  name: "Noorwood",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",
  email: "hello@noorwood.example",
  city: "Lahore, Pakistan",
  description:
    "Solid wood tables, chairs, beds and storage, made by hand to your size in a small Lahore workshop.",
};

export const nav = [
  { href: "/collection", label: "Collection" },
  { href: "/workshop", label: "Workshop" },
  { href: "/timber", label: "Timber" },
];
