import type { Work } from "@/lib/content";

/**
 * Line-drawn, blueprint-style illustrations used in place of project photos.
 * Swap any card for a real photo later by replacing <WorkArt> with next/image.
 */
export default function WorkArt({ kind }: { kind: Work["art"] }) {
  return (
    <svg viewBox="0 0 400 300" className="art" aria-hidden fill="none" stroke="currentColor" strokeWidth="1.1">
      <Grid />
      {kind === "platform" && <Platform />}
      {kind === "grid" && <SingleLine />}
      {kind === "motor" && <Motor />}
      {kind === "solar" && <Solar />}
      {kind === "field" && <Field />}
      {kind === "pcb" && <Pcb />}
    </svg>
  );
}

function Grid() {
  const lines = [];
  for (let x = 20; x < 400; x += 20) lines.push(<line key={`x${x}`} x1={x} y1="0" x2={x} y2="300" />);
  for (let y = 20; y < 300; y += 20) lines.push(<line key={`y${y}`} x1="0" y1={y} x2="400" y2={y} />);
  return <g className="art__grid">{lines}</g>;
}

function Platform() {
  return (
    <g className="art__draw">
      <path d="M40 250 Q 120 240 200 250 T 360 250" />
      <path d="M40 262 Q 120 252 200 262 T 360 262" opacity=".5" />
      <path d="M130 250 L150 150 M270 250 L250 150 M170 250 L175 150 M230 250 L225 150" />
      <path d="M140 200 L260 200 M145 175 L255 175" />
      <rect x="120" y="120" width="160" height="30" />
      <rect x="135" y="90" width="70" height="30" />
      <rect x="215" y="100" width="50" height="20" />
      <path d="M265 100 L300 70 L330 70" />
      <circle cx="330" cy="70" r="12" />
      <path d="M170 90 L170 50 L180 50 L180 90" />
      <path d="M175 50 L175 38" />
    </g>
  );
}

function SingleLine() {
  return (
    <g className="art__draw">
      <path d="M200 30 L200 70" />
      <circle cx="200" cy="85" r="15" />
      <circle cx="200" cy="105" r="15" />
      <path d="M200 120 L200 150" />
      <path d="M80 150 L320 150" strokeWidth="2" />
      {[100, 160, 240, 300].map((x) => (
        <g key={x}>
          <path d={`M${x} 150 L${x} 180`} />
          <rect x={x - 8} y="180" width="16" height="16" />
          <path d={`M${x} 196 L${x} 240`} />
          <path d={`M${x - 10} 240 L${x + 10} 240 M${x - 6} 246 L${x + 6} 246 M${x - 2} 252 L${x + 2} 252`} />
        </g>
      ))}
    </g>
  );
}

function Motor() {
  return (
    <g className="art__draw">
      <circle cx="200" cy="150" r="95" />
      <circle cx="200" cy="150" r="70" />
      <circle cx="200" cy="150" r="22" />
      {Array.from({ length: 12 }).map((_, i) => {
        const a = (i / 12) * Math.PI * 2;
        const x1 = 200 + Math.cos(a) * 70;
        const y1 = 150 + Math.sin(a) * 70;
        const x2 = 200 + Math.cos(a) * 95;
        const y2 = 150 + Math.sin(a) * 95;
        return <line key={i} x1={x1} y1={y1} x2={x2} y2={y2} />;
      })}
      <path d="M200 128 L200 172 M178 150 L222 150" />
    </g>
  );
}

function Solar() {
  return (
    <g className="art__draw">
      <circle cx="320" cy="65" r="22" />
      {Array.from({ length: 8 }).map((_, i) => {
        const a = (i / 8) * Math.PI * 2;
        return (
          <line key={i} x1={320 + Math.cos(a) * 30} y1={65 + Math.sin(a) * 30} x2={320 + Math.cos(a) * 40} y2={65 + Math.sin(a) * 40} />
        );
      })}
      <path d="M40 250 L360 250" />
      <path d="M60 250 L60 170 L200 100 L340 170 L340 250" />
      <path d="M90 160 L200 105 L310 160 L270 180 L200 145 L130 180 Z" />
      <path d="M145 132 L185 152 M175 118 L215 138 M225 118 L185 138 M255 132 L215 152" />
    </g>
  );
}

function Field() {
  return (
    <g className="art__draw">
      {[30, 55, 80, 105].map((r) => (
        <ellipse key={r} cx="200" cy="150" rx={r * 1.5} ry={r} />
      ))}
      <rect x="185" y="125" width="30" height="50" />
      <path d="M200 30 L200 270" strokeDasharray="4 6" />
    </g>
  );
}

function Pcb() {
  return (
    <g className="art__draw">
      <rect x="60" y="50" width="280" height="200" rx="6" />
      <rect x="160" y="110" width="80" height="80" />
      {[0, 1, 2, 3, 4].map((i) => (
        <g key={i}>
          <path d={`M${170 + i * 15} 110 L${170 + i * 15} 70`} />
          <path d={`M${170 + i * 15} 190 L${170 + i * 15} 215 L${100 + i * 10} 230`} />
        </g>
      ))}
      <path d="M160 130 L100 130 L100 90 M160 160 L90 160 M240 140 L300 140 L300 95 M240 170 L310 170 L310 220" />
      {[[100, 90], [90, 160], [300, 95], [310, 220]].map(([x, y]) => (
        <circle key={`${x}${y}`} cx={x} cy={y} r="5" />
      ))}
    </g>
  );
}
