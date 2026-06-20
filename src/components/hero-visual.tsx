"use client";

// Abstract knowledge-graph visual for the landing page hero.
// Uses CSS custom properties so it adapts automatically to light/dark theme.

export function HeroVisual() {
  // ── Dot grid ──────────────────────────────────────────
  // 480 × 400 viewBox, dot every 30 px
  const gridDots: { x: number; y: number }[] = [];
  for (let col = 0; col <= 16; col++) {
    for (let row = 0; row <= 13; row++) {
      gridDots.push({ x: col * 30, y: row * 30 });
    }
  }

  // ── Isometric cube (center 240, 200, half-size 58) ────
  const C = { x: 240, y: 200 };
  const S = 58;
  const hw = Math.round(S * 0.866); // ≈ 50
  const hh = Math.round(S * 0.5);   // 29

  const apex = [C.x, C.y - S] as [number, number];            // top
  const TR   = [C.x + hw, C.y - hh] as [number, number];      // top-right
  const MID  = [C.x, C.y] as [number, number];                 // centre
  const TL   = [C.x - hw, C.y - hh] as [number, number];      // top-left
  const BR   = [C.x + hw, C.y + hh] as [number, number];      // bottom-right
  const BOT  = [C.x, C.y + S] as [number, number];             // bottom
  const BL   = [C.x - hw, C.y + hh] as [number, number];      // bottom-left

  const topFace   = `M${apex[0]},${apex[1]} L${TR[0]},${TR[1]} L${MID[0]},${MID[1]} L${TL[0]},${TL[1]} Z`;
  const rightFace = `M${MID[0]},${MID[1]} L${TR[0]},${TR[1]} L${BR[0]},${BR[1]} L${BOT[0]},${BOT[1]} Z`;
  const leftFace  = `M${TL[0]},${TL[1]} L${MID[0]},${MID[1]} L${BOT[0]},${BOT[1]} L${BL[0]},${BL[1]} Z`;

  // ── Satellite nodes ────────────────────────────────────
  const satellites: [number, number][] = [
    [55, 55],    // 0 top-left
    [425, 55],   // 1 top-right
    [22, 200],   // 2 left-mid
    [458, 200],  // 3 right-mid
    [75, 345],   // 4 bottom-left
    [405, 345],  // 5 bottom-right
  ];

  // ── Lines from cube corners → satellites ───────────────
  const connections: [[number, number], [number, number]][] = [
    [TL, satellites[0]],
    [TR, satellites[1]],
    [TL, satellites[2]],
    [TR, satellites[3]],
    [BL, satellites[4]],
    [BR, satellites[5]],
  ];

  // ── Secondary (inner) nodes along each line at t=0.42 ─
  const midNodes = connections.map(([[x1, y1], [x2, y2]]) => ({
    x: Math.round(x1 + (x2 - x1) * 0.42),
    y: Math.round(y1 + (y2 - y1) * 0.42),
  }));

  return (
    <svg
      viewBox="0 0 480 400"
      className="w-full h-full"
      aria-hidden="true"
      style={{ overflow: "visible" }}
    >
      {/* ── Grid dots ── */}
      {gridDots.map(({ x, y }, i) => (
        <circle
          key={`g${i}`}
          cx={x} cy={y} r={1.4}
          fill="currentColor"
          opacity={0.08}
        />
      ))}

      {/* ── Connection lines ── */}
      {connections.map(([[x1, y1], [x2, y2]], i) => (
        <line
          key={`l${i}`}
          x1={x1} y1={y1} x2={x2} y2={y2}
          stroke="currentColor"
          strokeWidth={1}
          strokeOpacity={0.18}
          strokeDasharray="0"
        />
      ))}

      {/* ── Mid-line accent dots ── */}
      {midNodes.map(({ x, y }, i) => (
        <g key={`m${i}`}>
          <circle cx={x} cy={y} r={5} fill="var(--brand)" opacity={0.12} />
          <circle cx={x} cy={y} r={2.5} fill="var(--brand)" opacity={0.45} />
        </g>
      ))}

      {/* ── Cube faces ── */}
      {/* Top face — brand-tinted */}
      <path
        d={topFace}
        fill="var(--brand)"
        fillOpacity={0.18}
        stroke="var(--brand)"
        strokeWidth={1.5}
        strokeOpacity={0.7}
      />
      {/* Right face — slightly lighter */}
      <path
        d={rightFace}
        fill="currentColor"
        fillOpacity={0.05}
        stroke="currentColor"
        strokeWidth={1.5}
        strokeOpacity={0.35}
      />
      {/* Left face — slightly darker */}
      <path
        d={leftFace}
        fill="currentColor"
        fillOpacity={0.03}
        stroke="currentColor"
        strokeWidth={1.5}
        strokeOpacity={0.25}
      />

      {/* ── Cube inner cross lines (adds depth) ── */}
      <line x1={apex[0]} y1={apex[1]} x2={MID[0]} y2={MID[1]}
        stroke="currentColor" strokeWidth={1} strokeOpacity={0.15} />
      <line x1={TR[0]} y1={TR[1]} x2={BL[0]} y2={BL[1]}
        stroke="currentColor" strokeWidth={1} strokeOpacity={0.1} />
      <line x1={TL[0]} y1={TL[1]} x2={BR[0]} y2={BR[1]}
        stroke="currentColor" strokeWidth={1} strokeOpacity={0.1} />

      {/* ── Satellite nodes ── */}
      {satellites.map(([x, y], i) => (
        <g key={`s${i}`}>
          {/* Outer glow ring */}
          <circle cx={x} cy={y} r={10} fill="var(--brand)" opacity={0.1} />
          {/* Inner dot */}
          <circle cx={x} cy={y} r={5} fill="var(--brand)" opacity={0.75} />
          {/* White/light centre */}
          <circle cx={x} cy={y} r={2} fill="var(--brand-foreground)" opacity={0.5} />
        </g>
      ))}

      {/* ── Cube vertex highlights ── */}
      {[apex, TR, TL, BR, BOT, BL].map(([x, y], i) => (
        <circle
          key={`cv${i}`}
          cx={x} cy={y} r={3}
          fill="currentColor"
          opacity={0.4}
        />
      ))}

      {/* ── Central cube dot ── */}
      <circle cx={MID[0]} cy={MID[1]} r={4} fill="var(--brand)" opacity={0.6} />

      {/* ── Subtle outer ring around the whole visual ── */}
      <circle
        cx={240} cy={200} r={195}
        fill="none"
        stroke="currentColor"
        strokeWidth={0.5}
        strokeOpacity={0.05}
        strokeDasharray="4 8"
      />
    </svg>
  );
}
