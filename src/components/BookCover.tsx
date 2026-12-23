import type { Book } from "@/data/books";
import { cn } from "@/lib/utils";

const themes = {
  self: { bg: "var(--forest)", fg: "var(--ivory)", line: "var(--gold)" },
  learning: { bg: "var(--ivory)", fg: "var(--forest)", line: "var(--gold)" },
  major: { bg: "var(--sage)", fg: "var(--ivory)", line: "var(--ivory)" },
  career: { bg: "var(--ink)", fg: "var(--ivory)", line: "var(--gold)" },
  marriage: { bg: "var(--gold)", fg: "var(--ink)", line: "var(--ivory)" },
  parenting: { bg: "var(--ivory)", fg: "var(--forest)", line: "var(--sage)" },
  emotional: { bg: "var(--forest)", fg: "var(--ivory)", line: "var(--sage)" },
  lifespan: { bg: "var(--sage)", fg: "var(--ivory)", line: "var(--gold)" },
} as const;

function Symbol({ id, line }: { id: Book["id"]; line: string }) {
  const p = { fill: "none", stroke: line, strokeWidth: 2, strokeLinecap: "round" as const };
  switch (id) {
    case "lifespan":
      return (
        <g {...p}>
          <path d="M65 225 C95 80 205 80 235 225" />
          <path d="M80 240 H220" opacity="0.5" />
          {[0, 1, 2, 3, 4, 5, 6, 7, 8].map((i) => (
            <circle key={i} cx={70 + i * 20} cy={220 - Math.sin(i * Math.PI / 8) * 90} r="5" fill={line} />
          ))}
        </g>
      );
    case "self":
      return (
        <g {...p}>
          <ellipse cx="150" cy="150" rx="58" ry="74" />
          <ellipse cx="150" cy="150" rx="46" ry="62" opacity="0.5" />
          <path d="M150 210 V110 M150 175 C130 165 122 150 124 132 M150 160 C170 150 178 136 176 118 M150 140 C140 132 138 122 140 112" />
          <circle cx="124" cy="130" r="5" fill={line} />
          <circle cx="176" cy="116" r="5" fill={line} />
          <circle cx="140" cy="110" r="4" fill={line} />
        </g>
      );
    case "learning":
      return (
        <g {...p}>
          <path d="M90 215 H130 V185 H160 V155 H190 V125 H215" />
          <path d="M90 215 H215 M90 215 V100" opacity="0.4" />
          <circle cx="215" cy="125" r="6" fill={line} />
          <path d="M110 200 L200 110" strokeDasharray="3 6" opacity="0.7" />
          <rect x="130" y="185" width="30" height="30" opacity="0.3" />
          <rect x="160" y="155" width="30" height="60" opacity="0.3" />
        </g>
      );
    case "major":
      return (
        <g {...p}>
          <circle cx="150" cy="155" r="62" />
          <circle cx="150" cy="155" r="50" opacity="0.4" />
          <path d="M150 85 V100 M150 210 V225 M80 155 H95 M205 155 H220" />
          <path d="M150 155 L172 112 L158 160 Z" fill={line} />
          <path d="M150 155 L128 198 L142 150 Z" opacity="0.6" />
          <path d="M60 240 C100 220 120 230 150 225 M240 240 C200 220 180 230 150 225" opacity="0.5" />
        </g>
      );
    case "career":
      return (
        <g {...p}>
          <path d="M60 140 H240" opacity="0.6" />
          <circle cx="150" cy="140" r="26" opacity="0.8" />
          <path d="M150 140 L95 235 M150 140 L205 235" />
          <path d="M150 160 V172 M150 186 V202 M150 216 V235" strokeWidth="3" />
          <path d="M96 110 C115 100 130 104 140 96 M160 96 C172 104 188 100 204 110" opacity="0.4" />
        </g>
      );
    case "marriage":
      return (
        <g {...p}>
          <circle cx="122" cy="148" r="46" />
          <circle cx="178" cy="148" r="46" opacity="0.65" />
          <circle cx="150" cy="148" r="6" fill={line} stroke="none" />
          <path d="M150 216 V234" />
          <path d="M74 246 H226" opacity="0.4" />
          <path d="M122 102 C134 92 150 92 158 98 M142 98 C150 92 166 92 178 102" opacity="0.4" />
        </g>
      );
    case "parenting":
      return (
        <g {...p}>
          <path d="M76 118 C110 84 190 84 224 118" opacity="0.6" />
          <circle cx="116" cy="168" r="24" />
          <path d="M116 192 V236 M116 206 L94 228 M116 206 L138 228" />
          <circle cx="184" cy="196" r="15" opacity="0.8" />
          <path d="M184 211 V238 M184 222 L170 234 M184 222 L198 234" />
          <path d="M144 176 C158 182 166 188 170 194" strokeDasharray="3 5" opacity="0.5" />
          <path d="M72 246 H228" opacity="0.4" />
        </g>
      );
    case "emotional":
      return (
        <g {...p}>
          <path d="M150 178 C118 152 102 132 102 112 C102 93 117 81 135 81 C145 81 149 87 150 92 C151 87 155 81 165 81 C183 81 198 93 198 112 C198 132 182 152 150 178 Z" />
          <path d="M118 116 C128 105 139 127 150 116 C161 105 172 127 182 116" opacity="0.6" />
          <path d="M98 200 C122 188 178 188 202 200" opacity="0.6" />
          <path d="M80 222 C114 206 186 206 220 222" opacity="0.45" />
          <path d="M64 244 C106 224 194 224 236 244" opacity="0.3" />
        </g>
      );
  }
}

export function BookCover({ book, className }: { book: Book; className?: string }) {
  const t = themes[book.id];
  const parts = book.title.split(":");
  const ws = book.title.split(" ");
  const words = book.id === "lifespan" ? ["الإرشاد والنمو الإنساني", "عبر مراحل العمر"] : parts.length > 1 ? parts : ws.length > 2 ? [ws.slice(0, 2).join(" "), ws.slice(2).join(" ")] : parts;
  const colon = parts.length > 1;
  return (
    <svg
      viewBox="0 0 300 440"
      role="img"
      aria-label={`غلاف كتاب ${book.title}`}
      className={cn("block h-auto w-full rounded-sm shadow-book", className)}
    >
      <rect width="300" height="440" fill={t.bg} />
      <rect x="0" y="0" width="10" height="440" fill="black" opacity="0.12" />
      <rect x="22" y="22" width="256" height="396" fill="none" stroke={t.line} strokeOpacity="0.55" />
      <text x="150" y="58" textAnchor="middle" fill={t.line} fontFamily="Cairo" fontSize="12" fontWeight="700">
        سلسلة الإرشاد · {book.number.toLocaleString("ar-EG")}
      </text>
      <Symbol id={book.id} line={t.line} />
      <text x="150" y={words.length > 1 ? 300 : 312} textAnchor="middle" direction="rtl" fill={t.fg} fontFamily="Cairo" fontSize={book.id === "lifespan" ? 21 : words.length > 1 && !colon ? 26 : 28} fontWeight="800">
        {words[0]}
      </text>
      {words[1] && (
        <text x="150" y="334" textAnchor="middle" direction="rtl" fill={t.fg} fontFamily="Cairo" fontSize={colon ? 18 : 26} fontWeight={colon ? 600 : 800} opacity={colon ? 0.85 : 1}>
          {words[1].trim()}
        </text>
      )}
      <text x="150" y="362" textAnchor="middle" direction="rtl" fill={t.fg} fontFamily="IBM Plex Sans Arabic" fontSize="12" opacity="0.75">
        {book.tagline}
      </text>
      <line x1="125" y1="382" x2="175" y2="382" stroke={t.line} strokeOpacity="0.4" />
      <text x="150" y="402" textAnchor="middle" direction="rtl" fill={t.fg} fontFamily="Cairo" fontSize="13" fontWeight="700" opacity="0.9">
        محمد سعيد سالم
      </text>
      {/* Ivory covers sit on ivory pages and white cards; a faint forest edge keeps their outline visible. */}
      {t.bg === "var(--ivory)" && <rect x="0.75" y="0.75" width="298.5" height="438.5" fill="none" stroke="var(--forest)" strokeOpacity="0.22" strokeWidth="1.5" />}
    </svg>
  );
}
