export default function BackgroundPattern() {
  return (
    <div className="fixed inset-0 pointer-events-none z-0">
      <svg
        className="w-full h-full"
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 1200 800"
        preserveAspectRatio="xMidYMid slice"
      >
        <defs>
          <pattern id="bgPattern" x="0" y="0" width="400" height="400" patternUnits="userSpaceOnUse">
            {/* Berlin TV Tower - Red */}
            <g transform="translate(50, 20)" fill="none" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <line x1="25" y1="0" x2="25" y2="120" className="stroke-red-400/30 dark:stroke-red-400/50" />
              <circle cx="25" cy="60" r="12" className="stroke-red-400/30 dark:stroke-red-400/50 fill-red-400/10 dark:fill-red-400/20" />
              <path d="M15 55 L25 40 L35 55" className="stroke-red-400/30 dark:stroke-red-400/50" />
              <line x1="20" y1="120" x2="30" y2="120" className="stroke-red-400/30 dark:stroke-red-400/50" />
            </g>

            {/* Skateboard - Purple */}
            <g transform="translate(150, 100)" fill="none" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <path d="M0 15 Q5 5, 20 5 L60 5 Q75 5, 80 15" className="stroke-purple-400/30 dark:stroke-purple-400/50 fill-purple-400/10 dark:fill-purple-400/15" />
              <ellipse cx="15" cy="20" rx="8" ry="5" className="stroke-purple-400/30 dark:stroke-purple-400/50 fill-purple-400/15 dark:fill-purple-400/25" />
              <ellipse cx="65" cy="20" rx="8" ry="5" className="stroke-purple-400/30 dark:stroke-purple-400/50 fill-purple-400/15 dark:fill-purple-400/25" />
            </g>

            {/* Child figure 1 - Orange */}
            <g transform="translate(280, 50)" fill="none" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <circle cx="15" cy="10" r="8" className="stroke-orange-400/30 dark:stroke-orange-400/50 fill-orange-400/15 dark:fill-orange-400/25" />
              <path d="M15 18 L15 40" className="stroke-orange-400/30 dark:stroke-orange-400/50" />
              <path d="M15 25 L5 35" className="stroke-orange-400/30 dark:stroke-orange-400/50" />
              <path d="M15 25 L25 32" className="stroke-orange-400/30 dark:stroke-orange-400/50" />
              <path d="M15 40 L5 55" className="stroke-orange-400/30 dark:stroke-orange-400/50" />
              <path d="M15 40 L25 52" className="stroke-orange-400/30 dark:stroke-orange-400/50" />
            </g>

            {/* Brandenburg Gate - Yellow/Gold */}
            <g transform="translate(20, 180)" fill="none" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <rect x="0" y="30" width="80" height="5" className="stroke-yellow-500/30 dark:stroke-yellow-400/50 fill-yellow-400/10 dark:fill-yellow-400/20" />
              <line x1="10" y1="35" x2="10" y2="60" className="stroke-yellow-500/30 dark:stroke-yellow-400/50" />
              <line x1="30" y1="35" x2="30" y2="60" className="stroke-yellow-500/30 dark:stroke-yellow-400/50" />
              <line x1="50" y1="35" x2="50" y2="60" className="stroke-yellow-500/30 dark:stroke-yellow-400/50" />
              <line x1="70" y1="35" x2="70" y2="60" className="stroke-yellow-500/30 dark:stroke-yellow-400/50" />
              <path d="M35 10 L40 0 L45 10" className="stroke-yellow-500/30 dark:stroke-yellow-400/50" />
              <rect x="30" y="10" width="20" height="20" className="stroke-yellow-500/30 dark:stroke-yellow-400/50 fill-yellow-400/10 dark:fill-yellow-400/15" />
            </g>

            {/* Book - Blue */}
            <g transform="translate(150, 200)" fill="none" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <path d="M0 0 L0 35 L30 35 L30 0 Q15 5, 0 0" className="stroke-blue-400/30 dark:stroke-blue-400/50 fill-blue-400/10 dark:fill-blue-400/20" />
              <line x1="15" y1="5" x2="15" y2="35" className="stroke-blue-400/30 dark:stroke-blue-400/50" />
              <line x1="5" y1="12" x2="12" y2="12" className="stroke-blue-400/30 dark:stroke-blue-400/50" />
              <line x1="18" y1="12" x2="25" y2="12" className="stroke-blue-400/30 dark:stroke-blue-400/50" />
              <line x1="5" y1="18" x2="12" y2="18" className="stroke-blue-400/30 dark:stroke-blue-400/50" />
              <line x1="18" y1="18" x2="25" y2="18" className="stroke-blue-400/30 dark:stroke-blue-400/50" />
            </g>

            {/* Pencil - Green */}
            <g transform="translate(250, 180)" fill="none" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <path d="M0 50 L5 0 L15 0 L20 50 Z" className="stroke-green-400/30 dark:stroke-green-400/50 fill-green-400/10 dark:fill-green-400/20" />
              <path d="M5 50 L10 60 L15 50" className="stroke-green-400/30 dark:stroke-green-400/50 fill-amber-400/20 dark:fill-amber-400/30" />
              <line x1="5" y1="45" x2="15" y2="45" className="stroke-green-400/30 dark:stroke-green-400/50" />
            </g>

            {/* Child figure 2 with backpack - Pink */}
            <g transform="translate(320, 160)" fill="none" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <circle cx="20" cy="10" r="8" className="stroke-pink-400/30 dark:stroke-pink-400/50 fill-pink-400/15 dark:fill-pink-400/25" />
              <path d="M20 18 L20 45" className="stroke-pink-400/30 dark:stroke-pink-400/50" />
              <path d="M20 25 L10 38" className="stroke-pink-400/30 dark:stroke-pink-400/50" />
              <path d="M20 25 L30 38" className="stroke-pink-400/30 dark:stroke-pink-400/50" />
              <path d="M20 45 L12 65" className="stroke-pink-400/30 dark:stroke-pink-400/50" />
              <path d="M20 45 L28 65" className="stroke-pink-400/30 dark:stroke-pink-400/50" />
              <rect x="22" y="22" width="12" height="15" rx="2" className="stroke-pink-400/30 dark:stroke-pink-400/50 fill-pink-400/15 dark:fill-pink-400/25" />
            </g>

            {/* Soccer ball - Cyan */}
            <g transform="translate(50, 300)" fill="none" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <circle cx="20" cy="20" r="18" className="stroke-cyan-400/30 dark:stroke-cyan-400/50 fill-cyan-400/10 dark:fill-cyan-400/20" />
              <path d="M20 2 L14 12 L26 12 Z" className="stroke-cyan-400/30 dark:stroke-cyan-400/50 fill-cyan-400/20 dark:fill-cyan-400/30" />
              <path d="M5 15 L10 25 L5 35" className="stroke-cyan-400/30 dark:stroke-cyan-400/50" />
              <path d="M35 15 L30 25 L35 35" className="stroke-cyan-400/30 dark:stroke-cyan-400/50" />
            </g>

            {/* Bicycle - Lime */}
            <g transform="translate(140, 290)" fill="none" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <circle cx="15" cy="30" r="12" className="stroke-lime-500/30 dark:stroke-lime-400/50" />
              <circle cx="55" cy="30" r="12" className="stroke-lime-500/30 dark:stroke-lime-400/50" />
              <path d="M15 30 L35 10 L55 30" className="stroke-lime-500/30 dark:stroke-lime-400/50" />
              <path d="M35 10 L35 5" className="stroke-lime-500/30 dark:stroke-lime-400/50" />
              <path d="M32 5 L38 5" className="stroke-lime-500/30 dark:stroke-lime-400/50" />
              <line x1="35" y1="10" x2="25" y2="20" className="stroke-lime-500/30 dark:stroke-lime-400/50" />
            </g>

            {/* ABC letters - Multi-color */}
            <g transform="translate(260, 280)" fontFamily="sans-serif" fontWeight="bold" strokeWidth="1.5">
              <text x="0" y="25" fontSize="22" className="fill-red-400/40 dark:fill-red-400/60 stroke-red-400/20 dark:stroke-red-400/40">A</text>
              <text x="25" y="25" fontSize="22" className="fill-blue-400/40 dark:fill-blue-400/60 stroke-blue-400/20 dark:stroke-blue-400/40">B</text>
              <text x="50" y="25" fontSize="22" className="fill-green-400/40 dark:fill-green-400/60 stroke-green-400/20 dark:stroke-green-400/40">C</text>
            </g>

            {/* Child on swing - Violet */}
            <g transform="translate(330, 270)" fill="none" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <line x1="20" y1="0" x2="10" y2="40" className="stroke-violet-400/30 dark:stroke-violet-400/50" />
              <line x1="40" y1="0" x2="50" y2="40" className="stroke-violet-400/30 dark:stroke-violet-400/50" />
              <line x1="10" y1="40" x2="50" y2="40" className="stroke-violet-400/30 dark:stroke-violet-400/50" />
              <circle cx="30" cy="35" r="6" className="stroke-violet-400/30 dark:stroke-violet-400/50 fill-violet-400/15 dark:fill-violet-400/25" />
              <line x1="30" y1="41" x2="30" y2="55" className="stroke-violet-400/30 dark:stroke-violet-400/50" />
            </g>

            {/* Ice cream - Strawberry pink */}
            <g transform="translate(70, 350)" fill="none" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <path d="M10 20 L20 50 L30 20" className="stroke-amber-500/30 dark:stroke-amber-400/50 fill-amber-400/15 dark:fill-amber-400/25" />
              <ellipse cx="20" cy="15" rx="12" ry="10" className="stroke-rose-400/30 dark:stroke-rose-400/50 fill-rose-400/20 dark:fill-rose-400/30" />
              <ellipse cx="15" cy="8" rx="8" ry="6" className="stroke-sky-400/30 dark:stroke-sky-400/50 fill-sky-400/20 dark:fill-sky-400/30" />
              <ellipse cx="25" cy="8" rx="8" ry="6" className="stroke-lime-400/30 dark:stroke-lime-400/50 fill-lime-400/20 dark:fill-lime-400/30" />
            </g>

            {/* Star - Gold */}
            <g transform="translate(180, 350)" fill="none" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <path d="M20 0 L24 15 L40 15 L27 24 L32 40 L20 30 L8 40 L13 24 L0 15 L16 15 Z" 
                className="stroke-amber-400/35 dark:stroke-amber-400/55 fill-amber-400/20 dark:fill-amber-400/30" />
            </g>

            {/* Cloud - Sky blue */}
            <g transform="translate(280, 340)" fill="none" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <ellipse cx="25" cy="20" rx="20" ry="12" className="stroke-sky-400/30 dark:stroke-sky-400/50 fill-sky-400/15 dark:fill-sky-400/25" />
              <ellipse cx="45" cy="22" rx="15" ry="10" className="stroke-sky-400/30 dark:stroke-sky-400/50 fill-sky-400/15 dark:fill-sky-400/25" />
              <ellipse cx="10" cy="22" rx="12" ry="8" className="stroke-sky-400/30 dark:stroke-sky-400/50 fill-sky-400/15 dark:fill-sky-400/25" />
            </g>

            {/* Hearts - Red */}
            <g transform="translate(370, 100)" fill="none" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M10 6 C10 2, 0 2, 0 8 C0 14, 10 18, 10 18 C10 18, 20 14, 20 8 C20 2, 10 2, 10 6" 
                className="stroke-red-400/30 dark:stroke-red-400/50 fill-red-400/20 dark:fill-red-400/30" />
            </g>

            {/* Music note - Teal */}
            <g transform="translate(370, 200)" fill="none" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <ellipse cx="8" cy="25" rx="8" ry="6" className="stroke-teal-400/30 dark:stroke-teal-400/50 fill-teal-400/20 dark:fill-teal-400/30" />
              <line x1="16" y1="25" x2="16" y2="0" className="stroke-teal-400/30 dark:stroke-teal-400/50" />
              <path d="M16 0 Q25 5, 16 12" className="stroke-teal-400/30 dark:stroke-teal-400/50 fill-teal-400/15 dark:fill-teal-400/25" />
            </g>

            {/* Rainbow arc - Multi */}
            <g transform="translate(350, 320)" fill="none" strokeWidth="3" strokeLinecap="round">
              <path d="M0 40 Q25 -10, 50 40" className="stroke-red-400/25 dark:stroke-red-400/45" />
              <path d="M5 40 Q25 -5, 45 40" className="stroke-orange-400/25 dark:stroke-orange-400/45" />
              <path d="M10 40 Q25 0, 40 40" className="stroke-yellow-400/25 dark:stroke-yellow-400/45" />
              <path d="M15 40 Q25 5, 35 40" className="stroke-green-400/25 dark:stroke-green-400/45" />
              <path d="M20 40 Q25 10, 30 40" className="stroke-blue-400/25 dark:stroke-blue-400/45" />
            </g>
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#bgPattern)" />
      </svg>
    </div>
  );
}
