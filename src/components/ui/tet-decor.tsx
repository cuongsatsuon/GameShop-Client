import { cn } from "@/lib/utils";

/** Five-petal apricot blossom (hoa mai) — used as section icon & decoration. */
export function Blossom({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 40 40" className={cn("h-6 w-6", className)} aria-hidden="true">
      <g transform="translate(20 20)">
        {[0, 72, 144, 216, 288].map((deg) => (
          <ellipse
            key={deg}
            cx="0"
            cy="-9.5"
            rx="7"
            ry="9"
            transform={`rotate(${deg})`}
            fill="#ffd24a"
            stroke="#e08a00"
            strokeWidth="1.2"
          />
        ))}
        <circle r="5" fill="#f59e0b" />
        {[0, 60, 120, 180, 240, 300].map((deg) => (
          <circle key={deg} cx="0" cy="-6.5" r="1.1" fill="#b45309" transform={`rotate(${deg})`} />
        ))}
        <circle r="2.2" fill="#fff3a8" />
      </g>
    </svg>
  );
}

/** A small branch of apricot blossoms for panel / footer corners. */
export function BlossomBranch({ className }: { className?: string }) {
  const flowers: [number, number, number][] = [
    [40, 70, 1],
    [78, 46, 0.8],
    [112, 78, 1.1],
    [150, 40, 0.75],
    [176, 92, 0.9],
    [62, 112, 0.7],
  ];
  return (
    <svg viewBox="0 0 220 150" className={cn("pointer-events-none", className)} aria-hidden="true">
      <path
        d="M4 140C40 120 70 104 96 86s52-34 82-44 30-10 38-12M96 86c10 12 26 18 44 18M60 104c-6-14-6-28 2-42"
        fill="none"
        stroke="#7a3b26"
        strokeWidth="3.2"
        strokeLinecap="round"
      />
      {flowers.map(([x, y, s]) => (
        <g key={`${x}-${y}`} transform={`translate(${x - 20 * s} ${y - 20 * s}) scale(${s})`}>
          <g transform="translate(20 20)">
            {[0, 72, 144, 216, 288].map((deg) => (
              <ellipse
                key={deg}
                cx="0"
                cy="-8.5"
                rx="6.4"
                ry="8.2"
                transform={`rotate(${deg})`}
                fill="#ffd24a"
                stroke="#e08a00"
                strokeWidth="1"
              />
            ))}
            <circle r="4" fill="#f59e0b" />
            <circle r="1.8" fill="#fff3a8" />
          </g>
        </g>
      ))}
    </svg>
  );
}
