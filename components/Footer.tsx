import Link from "next/link";
import { nav, site } from "@/lib/site";
import { rooms } from "@/lib/pieces";
import { Logo } from "./Logo";

const link = "inline-block py-1.5 text-white/75 transition-colors hover:text-noor";

export function Footer() {
  return (
    <footer className="bg-ink text-white">
      <div className="wrap grid gap-12 py-16 md:grid-cols-[1.6fr_1fr_1fr_1.3fr] md:py-20">
        <div>
          <Logo />
          <p className="mt-5 max-w-xs text-white/75">Solid wood furniture, made to your size, one piece at a time.</p>
        </div>
        <nav aria-label="Rooms">
          <h2 className="mb-3 text-lg">Rooms</h2>
          <ul>{rooms.map((r) => <li key={r.id}><Link className={link} href={`/collection?room=${r.id}`}>{r.label}</Link></li>)}</ul>
        </nav>
        <nav aria-label="Studio">
          <h2 className="mb-3 text-lg">Studio</h2>
          <ul>{nav.map((n) => <li key={n.href}><Link className={link} href={n.href}>{n.label}</Link></li>)}</ul>
        </nav>
        <div>
          <h2 className="mb-3 text-lg">Talk to us</h2>
          <a className={`${link} break-all`} href={`mailto:${site.email}`}>{site.email}</a>
          <p className="py-1.5 text-white/75">{site.city}</p>
        </div>
      </div>
      <div className="wrap flex flex-wrap justify-between gap-3 border-t border-white/15 py-6 text-sm text-white/65">
        <p>© Noorwood</p>
        <Link href="/credits" className="underline underline-offset-4 hover:text-noor">Photo credits</Link>
      </div>
    </footer>
  );
}
