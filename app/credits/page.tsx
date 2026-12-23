import type { Metadata } from "next";

export const metadata: Metadata = { title: "Photo credits" };

const by2 = "https://creativecommons.org/licenses/by/2.0/";
const flickr = [
  ["Classic Workbench", "John McClumpha", "https://www.flickr.com/photos/john_mcclumpha/4485039687"],
  ["Common woodworking frame and box joints (first photo)", "Jordanhill School D&T Dept", "https://www.flickr.com/photos/designandtechnologydepartment/5137612909/"],
  ["Common woodworking frame and box joints (second photo)", "Jordanhill School D&T Dept", "https://www.flickr.com/photos/designandtechnologydepartment/5138205171"],
  ["Mortising chisel", "David Numan", "https://www.flickr.com/photos/57813190@N00/1841488509"],
  ["Carpenters shop", "Suzi Rosenberg", "https://www.flickr.com/photos/celticsu/3107432897"],
  ["Sawdust curls", "SMcGarnigle", "https://www.flickr.com/photos/mcbarnicle/4799369799"],
  ["Woodwork", "National Rural Knowledge Exchange", "https://www.flickr.com/photos/nationalrural/1112339653"],
];
const a = "underline decoration-noor decoration-2 underline-offset-[5px]";

export default function CreditsPage() {
  return (
    <>
      <div className="h-19 bg-ink" />
      <section className="wrap py-16 md:py-24">
        <div className="max-w-2xl text-lg">
          <h1 className="text-[clamp(2.6rem,5.6vw,4.5rem)]">Photo credits</h1>
          <p className="mt-6 text-moss">Noorwood is a concept brand. The photos stand in for its furniture and workshop, and the people who took them have no connection to it.</p>
          <h2 className="mt-12 text-3xl">Furniture, rooms and wood grain</h2>
          <p className="mt-4 text-moss">From the <a className={a} href="https://amazon-berkeley-objects.s3.amazonaws.com/index.html">Amazon Berkeley Objects dataset</a>, © Amazon.com, licensed under <a className={a} href="https://creativecommons.org/licenses/by/4.0/">CC BY 4.0</a>. Resized, and shown with colour effects in places.</p>
          <h2 className="mt-12 text-3xl">Workshop</h2>
          <p className="mt-4 text-moss">All licensed under <a className={a} href={by2}>CC BY 2.0</a>. Resized, cropped and slightly desaturated.</p>
          <ul className="mt-5 divide-y divide-line border-y border-line">{flickr.map(([t, who, href]) => <li key={href} className="py-4"><a className={a} href={href}>{t}</a> by {who}</li>)}</ul>
        </div>
      </section>
    </>
  );
}
