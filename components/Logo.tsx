export default function Logo({ className = "" }: { className?: string }) {
  return (
    <span className={`inline-flex items-center gap-3 ${className}`}>
      <svg viewBox="0 0 40 40" width="34" height="34" aria-hidden="true" fill="none">
        <path d="M4 14V4h10M26 4h10v10M36 26v10H26M14 36H4V26" stroke="#C89B3C" strokeWidth="2.5" />
        <path d="M14 14l12 12M26 14L14 26" stroke="#00D9FF" strokeWidth="2.5" />
      </svg>
      <span className="flex flex-col leading-none">
        <span className="font-display text-[0.95rem] font-extrabold tracking-[0.16em]">STORY FRAMES</span>
        <span className="mt-1 font-display text-[0.62rem] font-bold tracking-[0.5em] text-gold">STUDIO X</span>
      </span>
    </span>
  );
}
