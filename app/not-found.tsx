import { Button } from "@/components/Button";

export default function NotFound() {
  return (
    <section className="flex min-h-svh items-center bg-ink text-white">
      <div className="wrap pt-24">
        <h1 className="max-w-3xl text-[clamp(2.8rem,7vw,6rem)]">This page was never built</h1>
        <p className="mt-5 max-w-md text-lg text-white/80">The address may have a typo, or the piece has moved.</p>
        <div className="mt-9"><Button href="/collection">See the collection</Button></div>
      </div>
    </section>
  );
}
