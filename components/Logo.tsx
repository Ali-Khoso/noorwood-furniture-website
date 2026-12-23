/** Growth rings that also read as a low sun. */
export function Logo() {
  return (
    <span className="inline-flex items-center gap-2.5">
      <svg viewBox="0 0 24 24" className="h-7 w-7 text-noor" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
        <circle cx="12" cy="12" r="10.5" />
        <circle cx="10.8" cy="12.9" r="6.6" />
        <circle cx="9.8" cy="13.7" r="2.6" fill="currentColor" stroke="none" />
      </svg>
      <span className="font-display text-[1.45rem] font-semibold tracking-[-0.03em]">Noorwood</span>
    </span>
  );
}
