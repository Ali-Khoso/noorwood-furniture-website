import Link from "next/link";
import { ArrowRight } from "lucide-react";

const styles = {
  noor: "bg-noor text-ink hover:bg-white",
  ink: "bg-ink text-white hover:bg-pine",
  ghost: "text-white ring-1 ring-inset ring-white/50 hover:bg-white hover:text-ink",
};

export function Button({ href, children, tone = "noor" }: { href: string; children: React.ReactNode; tone?: keyof typeof styles }) {
  return (
    <Link href={href} className={`group inline-flex min-h-12 items-center gap-3 rounded-full px-6 py-3 font-medium transition-colors duration-300 ${styles[tone]}`}>
      {children}
      <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" aria-hidden="true" />
    </Link>
  );
}

export function TextLink({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <Link href={href} className="inline-flex min-h-11 items-center font-medium underline decoration-noor decoration-2 underline-offset-[7px] transition-[text-underline-offset] duration-300 hover:underline-offset-4">
      {children}
    </Link>
  );
}
