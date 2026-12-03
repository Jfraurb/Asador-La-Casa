import Link from "next/link";
import type { ReactNode } from "react";
import { direccionCompleta, enlaces, restaurante } from "@/lib/content";

export type Pregunta = { p: string; texto: string; r: ReactNode };

/** Preguntas frecuentes construidas solo con datos confirmados del restaurante. */
export function preguntasFrecuentes(): Pregunta[] {
  const r = restaurante;
  const horarioTexto = r.horario.length
    ? r.horario.map((h) => `${h.dia}: ${h.horas}`).join(". ")
    : "Consulta la disponibilidad de cada día en TheFork o llámanos por teléfono.";
  return [
    {
      p: "¿Dónde está La Botica de Ale?",
      texto: `En ${direccionCompleta}, en el barrio de ${r.direccion.barrio}.`,
      r: <>En <strong>{direccionCompleta}</strong>, en el barrio de {r.direccion.barrio}. <a href={enlaces.comoLlegar} target="_blank" rel="noopener noreferrer">Ver cómo llegar</a>.</>,
    },
    {
      p: "¿Cómo puedo reservar mesa?",
      texto: `Online en TheFork o llamando al ${r.telefono.visible}. También puedes enviar una solicitud desde la web; la reserva queda confirmada cuando el restaurante responde.`,
      r: <>Online en <a href={enlaces.reservar} target="_blank" rel="noopener noreferrer">TheFork</a> o llamando al <a href={enlaces.tel}>{r.telefono.visible}</a>. También puedes enviar una <Link href="/reservas">solicitud de reserva</Link>; queda confirmada cuando el restaurante te responde.</>,
    },
    {
      p: "¿Qué tipo de cocina ofrecéis?",
      texto: "Cocina mediterránea y española: tapas y entrantes, ibéricos y quesos y platos de la casa para compartir.",
      r: <>Cocina mediterránea y española: tapas y entrantes, ibéricos y quesos y platos de la casa para compartir. <Link href="/carta">Ver la carta</Link>.</>,
    },
    {
      p: "¿Cuál es el precio medio?",
      texto: `El precio medio es de unos ${r.precioMedio} € por persona.`,
      r: <>El precio medio es de unos <strong>{r.precioMedio} € por persona</strong>. Los precios de cada plato están en la carta.</>,
    },
    {
      p: "¿Tenéis información sobre alérgenos?",
      texto: "Sí. Si tienes alguna alergia o intolerancia, comunícalo a nuestro equipo antes de pedir y te indicaremos los alérgenos de cada plato.",
      r: <>Sí. Comunica cualquier alergia o intolerancia a nuestro equipo antes de pedir y te indicaremos los alérgenos de cada plato. <Link href="/alergenos">Más información</Link>.</>,
    },
    {
      p: "¿Cuál es el horario?",
      texto: horarioTexto,
      r: <>{horarioTexto}</>,
    },
  ];
}

export function Faq({ preguntas }: { preguntas: Pregunta[] }) {
  return (
    <div className="divide-y divide-carbon/10 border-y border-carbon/10">
      {preguntas.map((q) => (
        <details key={q.p} className="group py-1">
          <summary className="flex min-h-[64px] cursor-pointer list-none items-center justify-between gap-6 py-4 font-display text-2xl text-carbon marker:hidden hover:text-granate sm:text-[1.7rem] [&::-webkit-details-marker]:hidden">
            {q.p}
            <span aria-hidden="true" className="grid h-9 w-9 shrink-0 place-items-center rounded-full border border-oro/60 font-sans text-lg text-oro-700 transition group-open:rotate-45 group-open:bg-granate group-open:text-marfil">+</span>
          </summary>
          <div className="max-w-3xl pb-6 pr-12 leading-relaxed text-carbon-600 [&_a]:text-granate [&_a]:underline [&_a]:underline-offset-2">{q.r}</div>
        </details>
      ))}
    </div>
  );
}

export function faqSchema(preguntas: Pregunta[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: preguntas.map((q) => ({ "@type": "Question", name: q.p, acceptedAnswer: { "@type": "Answer", text: q.texto } })),
  };
}
