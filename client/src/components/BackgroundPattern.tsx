export default function BackgroundPattern() {
  return (
    <div className="fixed inset-0 pointer-events-none z-0 opacity-[0.04] dark:opacity-[0.08]">
      <svg
        className="w-full h-full text-foreground"
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 1200 800"
        preserveAspectRatio="xMidYMid slice"
      >
        <defs>
          <pattern id="bgPattern" x="0" y="0" width="400" height="400" patternUnits="userSpaceOnUse">
            <g fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
              {/* Berlin TV Tower */}
              <g transform="translate(50, 20)">
                <line x1="25" y1="0" x2="25" y2="120" />
                <circle cx="25" cy="60" r="12" />
                <path d="M15 55 L25 40 L35 55" />
                <line x1="20" y1="120" x2="30" y2="120" />
              </g>

              {/* Skateboard */}
              <g transform="translate(150, 100)">
                <path d="M0 15 Q5 5, 20 5 L60 5 Q75 5, 80 15" />
                <ellipse cx="15" cy="20" rx="8" ry="5" />
                <ellipse cx="65" cy="20" rx="8" ry="5" />
              </g>

              {/* Child figure 1 - running */}
              <g transform="translate(280, 50)">
                <circle cx="15" cy="10" r="8" />
                <path d="M15 18 L15 40" />
                <path d="M15 25 L5 35" />
                <path d="M15 25 L25 32" />
                <path d="M15 40 L5 55" />
                <path d="M15 40 L25 52" />
              </g>

              {/* Brandenburg Gate simplified */}
              <g transform="translate(20, 180)">
                <rect x="0" y="30" width="80" height="5" />
                <line x1="10" y1="35" x2="10" y2="60" />
                <line x1="30" y1="35" x2="30" y2="60" />
                <line x1="50" y1="35" x2="50" y2="60" />
                <line x1="70" y1="35" x2="70" y2="60" />
                <path d="M35 10 L40 0 L45 10" />
                <rect x="30" y="10" width="20" height="20" />
              </g>

              {/* Book */}
              <g transform="translate(150, 200)">
                <path d="M0 0 L0 35 L30 35 L30 0 Q15 5, 0 0" />
                <line x1="15" y1="5" x2="15" y2="35" />
                <line x1="5" y1="10" x2="12" y2="10" />
                <line x1="18" y1="10" x2="25" y2="10" />
                <line x1="5" y1="15" x2="12" y2="15" />
                <line x1="18" y1="15" x2="25" y2="15" />
              </g>

              {/* Pencil */}
              <g transform="translate(250, 180)">
                <path d="M0 50 L5 0 L15 0 L20 50 Z" />
                <path d="M5 50 L10 60 L15 50" />
                <line x1="5" y1="45" x2="15" y2="45" />
              </g>

              {/* Child figure 2 - with backpack */}
              <g transform="translate(320, 160)">
                <circle cx="20" cy="10" r="8" />
                <path d="M20 18 L20 45" />
                <path d="M20 25 L10 38" />
                <path d="M20 25 L30 38" />
                <path d="M20 45 L12 65" />
                <path d="M20 45 L28 65" />
                <rect x="22" y="22" width="12" height="15" rx="2" />
              </g>

              {/* Soccer ball */}
              <g transform="translate(50, 300)">
                <circle cx="20" cy="20" r="18" />
                <path d="M20 2 L14 12 L26 12 Z" />
                <path d="M5 15 L10 25 L5 35" />
                <path d="M35 15 L30 25 L35 35" />
              </g>

              {/* Bicycle */}
              <g transform="translate(140, 290)">
                <circle cx="15" cy="30" r="12" />
                <circle cx="55" cy="30" r="12" />
                <path d="M15 30 L35 10 L55 30" />
                <path d="M35 10 L35 5" />
                <path d="M32 5 L38 5" />
                <line x1="35" y1="10" x2="25" y2="20" />
              </g>

              {/* ABC letters */}
              <g transform="translate(260, 280)" fontSize="24" fontFamily="sans-serif" fontWeight="bold">
                <text x="0" y="25">A</text>
                <text x="25" y="25">B</text>
                <text x="50" y="25">C</text>
              </g>

              {/* Child on swing */}
              <g transform="translate(330, 270)">
                <line x1="20" y1="0" x2="10" y2="40" />
                <line x1="40" y1="0" x2="50" y2="40" />
                <line x1="10" y1="40" x2="50" y2="40" />
                <circle cx="30" cy="35" r="6" />
                <line x1="30" y1="41" x2="30" y2="55" />
              </g>

              {/* Ice cream */}
              <g transform="translate(70, 350)">
                <path d="M10 20 L20 50 L30 20" />
                <ellipse cx="20" cy="15" rx="12" ry="10" />
                <ellipse cx="15" cy="8" rx="8" ry="6" />
                <ellipse cx="25" cy="8" rx="8" ry="6" />
              </g>

              {/* Star */}
              <g transform="translate(180, 350)">
                <path d="M20 0 L24 15 L40 15 L27 24 L32 40 L20 30 L8 40 L13 24 L0 15 L16 15 Z" />
              </g>

              {/* Cloud */}
              <g transform="translate(280, 340)">
                <ellipse cx="25" cy="20" rx="20" ry="12" />
                <ellipse cx="45" cy="22" rx="15" ry="10" />
                <ellipse cx="10" cy="22" rx="12" ry="8" />
              </g>
            </g>
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#bgPattern)" />
      </svg>
    </div>
  );
}
