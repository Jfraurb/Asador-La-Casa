import type { SVGProps } from "react";

/**
 * Bodegón mediterráneo ilustrado (propio de la marca). Se usa mientras no haya
 * fotografía real: nunca se presenta como foto del restaurante.
 */
type Variante = "mesa" | "bodega" | "salon";

const C = {
  marfil: "#F5F0E7",
  crema: "#EAE1D1",
  oro: "#C39B65",
  oroOsc: "#8C6A3C",
  granate: "#641F2A",
  vino: "#7A2332",
  botella: "#2E4A3E",
  botellaOsc: "#1B2E26",
  oliva: "#7C8A3E",
  olivaOsc: "#56632A",
  jamon: "#B4535E",
  queso: "#E8CF8E",
  corteza: "#B88A4A",
  madera: "#9C7146",
  maderaOsc: "#7A5533",
  barro: "#A4583F",
};

function Botella({ x, y, s = 1, etiqueta = "LA BOTICA" }: { x: number; y: number; s?: number; etiqueta?: string }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <path d="M-34 0 V-170 Q-34 -205 -12 -222 V-292 H12 V-222 Q34 -205 34 -170 V0 Q34 10 0 10 Q-34 10 -34 0 Z" fill={C.botella} />
      <path d="M-22 -10 V-166 Q-22 -196 -6 -210" stroke={C.marfil} strokeOpacity=".22" strokeWidth="6" fill="none" strokeLinecap="round" />
      <rect x="-14" y="-318" width="28" height="34" rx="3" fill={C.granate} />
      <rect x="-14" y="-292" width="28" height="6" fill={C.oro} />
      <rect x="-30" y="-140" width="60" height="78" rx="3" fill={C.marfil} />
      <rect x="-25" y="-135" width="50" height="68" rx="2" fill="none" stroke={C.oro} strokeWidth="1.2" />
      <text x="0" y="-108" textAnchor="middle" fontFamily="var(--font-dmsans), sans-serif" fontSize="7.5" letterSpacing="1.2" fill={C.granate}>{etiqueta}</text>
      <text x="0" y="-86" textAnchor="middle" fontFamily="var(--font-cormorant), serif" fontStyle="italic" fontSize="15" fill={C.botellaOsc}>Nº 1</text>
    </g>
  );
}

function Copa({ x, y, s = 1, blanco = false }: { x: number; y: number; s?: number; blanco?: boolean }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <ellipse cx="0" cy="0" rx="34" ry="7" fill={C.marfil} fillOpacity=".18" />
      <path d="M-30 0 Q0 -10 30 0" stroke={C.marfil} strokeOpacity=".7" strokeWidth="2" fill="none" />
      <path d="M0 -4 V-92" stroke={C.marfil} strokeOpacity=".75" strokeWidth="3" />
      <path d="M-46 -200 Q-52 -120 0 -94 Q52 -120 46 -200 Z" fill={C.marfil} fillOpacity=".12" stroke={C.marfil} strokeOpacity=".75" strokeWidth="2" />
      <path d="M-47 -150 Q0 -140 47 -150 Q44 -112 0 -97 Q-44 -112 -47 -150 Z" fill={blanco ? "#E3C77E" : C.vino} />
      <ellipse cx="0" cy="-150" rx="47" ry="7" fill={blanco ? "#F1DFA6" : C.jamon} fillOpacity=".55" />
      <path d="M-32 -190 Q-38 -150 -26 -126" stroke={C.marfil} strokeOpacity=".55" strokeWidth="4" fill="none" strokeLinecap="round" />
    </g>
  );
}

function Tabla({ x, y }: { x: number; y: number }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      {/* tabla de madera */}
      <ellipse cx="0" cy="30" rx="190" ry="24" fill="#000" fillOpacity=".22" />
      <path d="M-180 0 Q-180 -26 -150 -28 H150 Q180 -26 180 0 V12 Q180 30 150 30 H-150 Q-180 30 -180 12 Z" fill={C.madera} />
      <path d="M-180 0 Q-180 -26 -150 -28 H150 Q180 -26 180 0 Q180 12 150 12 H-150 Q-180 12 -180 0 Z" fill="#B0845A" />
      <path d="M-140 -12 H60 M-100 -2 H120" stroke={C.maderaOsc} strokeOpacity=".35" strokeWidth="1.5" />
      <path d="M180 -4 H214 Q226 -4 226 -14 Q226 -24 214 -24 H180" fill={C.maderaOsc} />
      {/* lonchas de ibérico */}
      {[-150, -122, -94].map((dx, i) => (
        <g key={i} transform={`translate(${dx} -30) rotate(${-8 + i * 6})`}>
          <path d="M0 0 Q20 -30 52 -18 Q70 -6 56 14 Q30 26 6 16 Q-8 10 0 0 Z" fill={C.jamon} />
          <path d="M8 -4 Q26 -22 48 -14 M10 8 Q30 14 50 4" stroke={C.marfil} strokeOpacity=".7" strokeWidth="2.2" fill="none" strokeLinecap="round" />
        </g>
      ))}
      {/* cuñas de queso */}
      {[0, 34].map((dx, i) => (
        <g key={i} transform={`translate(${-10 + dx} -24)`}>
          <path d="M0 0 L60 -2 L22 -46 Z" fill={C.queso} />
          <path d="M22 -46 L60 -2" stroke={C.corteza} strokeWidth="6" strokeLinecap="round" />
          <circle cx="24" cy="-12" r="2.5" fill={C.corteza} fillOpacity=".5" />
          <circle cx="34" cy="-22" r="1.8" fill={C.corteza} fillOpacity=".5" />
        </g>
      ))}
      {/* pan */}
      <g transform="translate(96 -26)">
        <path d="M0 0 Q-4 -40 28 -46 Q62 -48 64 -10 Q64 2 52 2 H10 Q0 2 0 0 Z" fill="#D9B57A" />
        <path d="M6 -4 Q4 -34 30 -38 Q56 -38 58 -8" fill={C.crema} />
        <circle cx="22" cy="-22" r="2" fill={C.corteza} fillOpacity=".5" />
        <circle cx="40" cy="-14" r="2" fill={C.corteza} fillOpacity=".5" />
      </g>
      {/* gildas */}
      {[0, 1].map((i) => (
        <g key={i} transform={`translate(${-60 + i * 34} -4) rotate(${-74 + i * 8})`}>
          <path d="M0 0 H120" stroke="#D9C29A" strokeWidth="2.4" />
          <ellipse cx="26" cy="0" rx="10" ry="8" fill={C.oliva} />
          <ellipse cx="23" cy="-2" rx="3" ry="2" fill={C.marfil} fillOpacity=".4" />
          <path d="M40 0 Q50 -9 60 0 Q70 9 80 0" stroke={C.olivaOsc} strokeWidth="7" fill="none" strokeLinecap="round" />
          <path d="M82 0 Q90 -10 100 -4 Q106 4 96 8 Q88 10 86 4" fill="#8E6B54" />
          <ellipse cx="110" cy="0" rx="9" ry="7.5" fill={C.oliva} />
        </g>
      ))}
    </g>
  );
}

function Cuenco({ x, y, s = 1 }: { x: number; y: number; s?: number }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <ellipse cx="0" cy="14" rx="64" ry="10" fill="#000" fillOpacity=".2" />
      <path d="M-60 -18 Q-58 18 0 18 Q58 18 60 -18 Z" fill={C.barro} />
      <ellipse cx="0" cy="-18" rx="60" ry="13" fill="#8A4632" />
      {[[-28, -22], [-8, -26], [14, -22], [32, -20], [-16, -16], [6, -15], [24, -14]].map(([cx, cy], i) => (
        <g key={i}>
          <ellipse cx={cx} cy={cy} rx="10" ry="8" fill={i % 3 === 0 ? C.olivaOsc : C.oliva} />
          <ellipse cx={cx - 3} cy={cy - 2} rx="3" ry="2" fill={C.marfil} fillOpacity=".35" />
        </g>
      ))}
      <path d="M-48 -4 Q0 10 48 -4" stroke={C.marfil} strokeOpacity=".25" strokeWidth="3" fill="none" />
    </g>
  );
}

function Rama({ x, y, s = 1, r = 0 }: { x: number; y: number; s?: number; r?: number }) {
  const hojas: [number, number, number][] = [[20, -10, -30], [44, -26, 20], [66, -36, -40], [90, -52, 10], [112, -60, -30], [32, -4, 60], [76, -30, 70]];
  return (
    <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
      <path d="M0 0 Q60 -20 130 -66" stroke={C.oroOsc} strokeWidth="2.5" fill="none" strokeLinecap="round" />
      {hojas.map(([hx, hy, hr], i) => (
        <path key={i} transform={`translate(${hx} ${hy}) rotate(${hr})`} d="M0 0 Q14 -8 30 0 Q14 8 0 0 Z" fill={i % 2 ? C.olivaOsc : "#8F9C58"} />
      ))}
      <ellipse cx="58" cy="-14" rx="6" ry="8" fill={C.botellaOsc} />
      <ellipse cx="100" cy="-40" rx="6" ry="8" fill={C.oliva} />
    </g>
  );
}

function Fondo({ variante }: { variante: Variante }) {
  const g1 = variante === "bodega" ? "#1F3329" : variante === "salon" ? "#2A2620" : "#243C32";
  return (
    <>
      <defs>
        <radialGradient id={`luz-${variante}`} cx="30%" cy="20%" r="80%">
          <stop offset="0" stopColor={C.oro} stopOpacity=".35" />
          <stop offset=".6" stopColor={C.oro} stopOpacity="0" />
        </radialGradient>
        <linearGradient id={`mesa-${variante}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={C.granate} />
          <stop offset="1" stopColor="#3C1219" />
        </linearGradient>
      </defs>
      <rect width="600" height="720" fill={g1} />
      <rect width="600" height="720" fill={`url(#luz-${variante})`} />
      <rect y="520" width="600" height="200" fill={`url(#mesa-${variante})`} />
      <path d="M0 520 H600" stroke={C.oro} strokeOpacity=".4" strokeWidth="1.5" />
    </>
  );
}

export default function Bodegon({ variante = "mesa", className, ...p }: SVGProps<SVGSVGElement> & { variante?: Variante }) {
  return (
    <svg viewBox="0 0 600 720" preserveAspectRatio="xMidYMid slice" className={className} role="img" aria-label="Ilustración de un bodegón mediterráneo" {...p}>
      <Fondo variante={variante} />
      {variante === "mesa" && (
        <>
          <Rama x={34} y={150} s={1.2} r={-6} />
          <Botella x={170} y={520} s={1.05} />
          <Copa x={330} y={526} s={1.05} />
          <Cuenco x={470} y={540} s={1} />
          <Tabla x={270} y={640} />
        </>
      )}
      {variante === "bodega" && (
        <>
          <Rama x={380} y={120} s={1.1} r={8} />
          <Botella x={130} y={530} s={1.05} etiqueta="TINTO" />
          <Botella x={228} y={530} s={0.92} etiqueta="BLANCO" />
          <Copa x={370} y={536} s={1.1} />
          <Copa x={486} y={540} s={0.95} blanco />
          <Cuenco x={300} y={640} s={0.95} />
        </>
      )}
      {variante === "salon" && (
        <>
          {/* ventanal en arco y mesa puesta */}
          <path d="M150 520 V230 Q150 120 300 110 Q450 120 450 230 V520" fill="none" stroke={C.oro} strokeOpacity=".55" strokeWidth="3" />
          <path d="M300 112 V520 M150 330 H450" stroke={C.oro} strokeOpacity=".3" strokeWidth="2" />
          <path d="M170 520 V236 Q172 140 300 130 Q428 140 430 236 V520 Z" fill={C.oro} fillOpacity=".08" />
          <g transform="translate(300 92)">
            <path d="M-50 0 H50 L36 -26 H-36 Z" fill={C.oroOsc} />
            <path d="M0 -26 V-90" stroke={C.oroOsc} strokeWidth="2" />
            <ellipse cx="0" cy="6" rx="60" ry="10" fill={C.oro} fillOpacity=".25" />
          </g>
          <Rama x={70} y={300} s={1} r={-20} />
          <Copa x={220} y={540} s={0.8} />
          <Copa x={382} y={540} s={0.8} />
          <Botella x={300} y={548} s={0.85} />
          <Tabla x={300} y={648} />
        </>
      )}
    </svg>
  );
}
