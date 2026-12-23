import Image from "next/image";

export function PageHero({ title, text, image, alt, position = "center" }: { title: string; text: string; image: string; alt: string; position?: string }) {
  return (
    <section className="relative isolate flex min-h-[68svh] items-end overflow-hidden bg-ink text-white">
      <Image src={image} alt={alt} fill preload sizes="100vw" className="-z-20 object-cover" style={{ objectPosition: position }} />
      <div className="absolute inset-0 -z-10 bg-linear-to-t from-ink via-ink/60 to-ink/45" aria-hidden="true" />
      <div className="wrap pb-14 pt-36 md:pb-20">
        <h1 className="max-w-4xl text-[clamp(2.6rem,6.6vw,5.6rem)]">{title}</h1>
        <p className="mt-6 max-w-xl text-lg text-white/85">{text}</p>
      </div>
    </section>
  );
}
