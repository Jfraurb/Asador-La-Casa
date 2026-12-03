const pasos = [
  { n: "01", t: "Elige día y hora", d: "Consulta la disponibilidad en TheFork o llámanos." },
  { n: "02", t: "Indica cuántos sois", d: "Y cuéntanos si celebráis algo o hay alguna alergia." },
  { n: "03", t: "Te esperamos en Huelin", d: "Calle Tomás Echeverría, 3. Ven con hambre y sin prisa." },
];

export default function PasosReserva({ claro = false }: { claro?: boolean }) {
  return (
    <ol className="grid gap-px overflow-hidden rounded-sm sm:grid-cols-3">
      {pasos.map((p) => (
        <li key={p.n} className={`reveal p-7 ${claro ? "bg-marfil/[0.06] text-marfil" : "bg-marfil-50 text-carbon"}`}>
          <span className={`font-display text-5xl italic ${claro ? "text-oro" : "text-oro-700"}`}>{p.n}</span>
          <h3 className="mt-3 text-2xl font-semibold">{p.t}</h3>
          <p className={`mt-2 leading-relaxed ${claro ? "text-marfil/75" : "text-carbon-600"}`}>{p.d}</p>
        </li>
      ))}
    </ol>
  );
}
