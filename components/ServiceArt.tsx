import type { Service } from "@/lib/content";

/** Decorative, per-service SVG motifs. Colour comes from `currentColor`. */
export default function ServiceArt({ id }: { id: Service["id"] }) {
  const common = { viewBox: "0 0 200 200", fill: "none", "aria-hidden": true as const, className: "h-full w-full" };

  switch (id) {
    case "research":
      return (
        <svg {...common}>
          <g stroke="currentColor" strokeWidth="1">
            <circle cx="100" cy="100" r="90" />
            <circle cx="100" cy="100" r="62" />
            <circle cx="100" cy="100" r="34" />
            <path d="M100 4V196M4 100H196" />
          </g>
          <g className="animate-spin-slow" style={{ transformOrigin: "100px 100px" }}>
            <path d="M100 100L100 10A90 90 0 0 1 158 31Z" fill="currentColor" opacity="0.35" />
          </g>
          <g fill="currentColor">
            <circle cx="150" cy="62" r="4" />
            <circle cx="62" cy="128" r="3" />
            <circle cx="128" cy="150" r="3" />
          </g>
        </svg>
      );
    case "verbal":
      return (
        <svg {...common}>
          <g fill="currentColor">
            {[28, 64, 40, 110, 150, 90, 130, 56, 100, 34, 72, 46].map((h, i) => (
              <rect key={i} x={10 + i * 15.5} y={100 - h / 2} width="8" height={h} rx="4" opacity={0.35 + (i % 4) * 0.2} />
            ))}
          </g>
        </svg>
      );
    case "visual":
      return (
        <svg {...common}>
          <circle cx="72" cy="78" r="52" fill="currentColor" />
          <rect x="88" y="86" width="96" height="96" stroke="currentColor" strokeWidth="3" />
          <path d="M40 176L112 52l72 124Z" stroke="currentColor" strokeWidth="3" opacity="0.7" />
        </svg>
      );
    case "governance":
      return (
        <svg {...common}>
          {Array.from({ length: 16 }).map((_, n) => {
            const x = (n % 4) * 46 + 8;
            const y = Math.floor(n / 4) * 46 + 8;
            const hi = n === 5 || n === 10;
            return (
              <rect
                key={n}
                x={x}
                y={y}
                width="38"
                height="38"
                fill={hi ? "currentColor" : "none"}
                stroke="currentColor"
                strokeWidth="1.5"
                opacity={hi ? 1 : 0.55}
              />
            );
          })}
        </svg>
      );
    case "collateral":
      return (
        <svg {...common}>
          <rect x="14" y="52" width="120" height="76" rx="4" transform="rotate(-8 74 90)" stroke="currentColor" strokeWidth="2" />
          <rect x="104" y="30" width="62" height="120" rx="10" stroke="currentColor" strokeWidth="2" />
          <rect x="114" y="44" width="42" height="26" fill="currentColor" opacity="0.5" />
          <circle cx="70" cy="156" r="26" fill="currentColor" opacity="0.3" />
        </svg>
      );
    case "growth":
      return (
        <svg {...common}>
          {[30, 50, 72, 104, 140].map((h, i) => (
            <rect key={i} x={16 + i * 34} y={190 - h} width="22" height={h} fill="currentColor" opacity={0.25 + i * 0.15} />
          ))}
          <path d="M16 120L74 84l36 24 72-72" stroke="currentColor" strokeWidth="3" />
          <path d="M156 32h28v28" stroke="currentColor" strokeWidth="3" />
        </svg>
      );
  }
}
