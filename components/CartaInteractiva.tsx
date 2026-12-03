"use client";
import Image from "next/image";
import { useEffect, useMemo, useState } from "react";
import { precio, type CategoriaCarta } from "@/lib/content";
import { Alergenos } from "./ui";
import { Ornamento } from "./Illustrations";

export default function CartaInteractiva({ categorias, nota }: { categorias: CategoriaCarta[]; nota: string }) {
  const [activa, setActiva] = useState<string>("todas");
  const [busqueda, setBusqueda] = useState("");

  useEffect(() => {
    const c = new URLSearchParams(window.location.search).get("categoria");
    if (c && categorias.some((x) => x.id === c)) setActiva(c);
    const antes = () => { setActiva("todas"); setBusqueda(""); };
    window.addEventListener("beforeprint", antes);
    return () => window.removeEventListener("beforeprint", antes);
  }, [categorias]);

  const elegir = (id: string) => {
    setActiva(id);
    const url = new URL(window.location.href);
    if (id === "todas") url.searchParams.delete("categoria");
    else url.searchParams.set("categoria", id);
    window.history.replaceState(null, "", url);
  };

  const norm = (s: string) => s.normalize("NFD").replace(/\p{Diacritic}/gu, "").toLowerCase();
  const visibles = useMemo(() => {
    const q = norm(busqueda.trim());
    return categorias
      .filter((c) => activa === "todas" || c.id === activa)
      .map((c) => ({ ...c, platos: q ? c.platos.filter((p) => norm(`${p.nombre} ${p.descripcion}`).includes(q)) : c.platos }))
      .filter((c) => c.platos.length);
  }, [categorias, activa, busqueda]);

  const total = visibles.reduce((n, c) => n + c.platos.length, 0);

  return (
    <div>
      <div className="sticky top-[var(--header-h)] z-20 -mx-4 border-b border-carbon/10 bg-marfil/95 px-4 py-3 backdrop-blur-md print:hidden sm:-mx-6 sm:px-6 lg:mx-0 lg:mt-2 lg:rounded-full lg:border lg:px-3">
        <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
          <div role="group" aria-label="Filtrar la carta por categoría" className="scrollbar-none -mx-1 flex gap-2 overflow-x-auto px-1">
            {[{ id: "todas", nombre: "Toda la carta" }, ...categorias].map((c) => (
              <button
                key={c.id}
                type="button"
                aria-pressed={activa === c.id}
                onClick={() => elegir(c.id)}
                className={`min-h-[44px] shrink-0 rounded-full border px-5 font-detail text-sm font-medium transition ${
                  activa === c.id ? "border-granate bg-granate text-marfil" : "border-carbon/20 bg-white/60 text-carbon hover:border-granate hover:text-granate"
                }`}
              >
                {c.nombre}
              </button>
            ))}
          </div>
          <div className="flex gap-2">
            <div className="relative flex-1 lg:w-64">
              <label htmlFor="buscar-plato" className="sr-only">Buscar un plato</label>
              <svg aria-hidden="true" viewBox="0 0 24 24" className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-carbon-500" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="11" cy="11" r="7" /><path d="m20 20-3.5-3.5" /></svg>
              <input
                id="buscar-plato"
                type="search"
                value={busqueda}
                onChange={(e) => setBusqueda(e.target.value)}
                placeholder="Buscar un plato…"
                className="min-h-[44px] w-full rounded-full border border-carbon/20 bg-white/70 pl-10 pr-4 text-base placeholder:text-carbon-500 focus:border-granate focus:outline-none focus:ring-2 focus:ring-granate/20"
              />
            </div>
            <button type="button" onClick={() => window.print()} className="hidden min-h-[44px] shrink-0 items-center gap-2 rounded-full border border-carbon/20 bg-white/60 px-4 font-detail text-sm font-medium hover:border-granate hover:text-granate sm:inline-flex">
              <svg aria-hidden="true" viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="1.8"><path d="M7 9V3h10v6M7 17H4v-6a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v6h-3" /><rect x="7" y="14" width="10" height="7" /></svg>
              Imprimir
            </button>
          </div>
        </div>
      </div>

      <p className="sr-only" aria-live="polite">{total} platos mostrados</p>

      {visibles.length === 0 ? (
        <div className="py-20 text-center">
          <p className="font-display text-3xl text-carbon">No encontramos ese plato.</p>
          <button type="button" className="btn-linea mt-6" onClick={() => { setBusqueda(""); elegir("todas"); }}>Ver toda la carta</button>
        </div>
      ) : null}

      <div className="hidden print:mb-6 print:block print:text-center">
        <p className="font-display text-4xl">La Botica de Ale</p>
        <p className="text-sm">Calle Tomás Echeverría, 3 · 29002 Málaga (Huelin) · 682 11 13 99</p>
      </div>

      {visibles.map((c) => (
        <section key={c.id} id={c.id} aria-labelledby={`h-${c.id}`} className="mt-12 break-inside-avoid print:mt-6">
          <div className="etiqueta rounded-sm px-5 py-10 sm:px-10 lg:px-14 lg:py-14 print:border-0 print:p-0 print:shadow-none">
            <header className="text-center">
              <span className="label text-oro-700">{c.etiqueta}</span>
              <h2 id={`h-${c.id}`} className="mt-2 text-4xl font-medium text-carbon sm:text-5xl">{c.nombre}</h2>
              <p className="mt-2 text-carbon-600">{c.intro}</p>
              <Ornamento className="mx-auto mt-5 w-40 text-oro print:hidden" />
            </header>
            <ul className="mt-10 grid gap-x-14 gap-y-8 lg:grid-cols-2">
              {c.platos.map((p) => (
                <li key={p.id} className="flex gap-4 break-inside-avoid">
                  {p.imagen ? (
                    <div className="relative h-20 w-20 shrink-0 overflow-hidden rounded-full print:hidden">
                      <Image src={p.imagen} alt={p.imagenAlt || p.nombre} fill sizes="80px" className="object-cover" />
                    </div>
                  ) : null}
                  <div className="min-w-0 flex-1">
                    <div className="flex items-baseline gap-3">
                      <h3 className="font-display text-[1.55rem] font-semibold leading-tight text-carbon">{p.nombre}</h3>
                      <span aria-hidden="true" className="mb-1.5 min-w-6 flex-1 border-b border-dotted border-carbon/30" />
                      <span className="shrink-0 font-detail text-lg font-semibold text-granate">
                        <span className="sr-only">Precio: </span>{precio(p.precio)}
                      </span>
                    </div>
                    <p className="mt-1 leading-relaxed text-carbon-600">{p.descripcion}</p>
                    <div className="mt-2 print:hidden"><Alergenos plato={p} /></div>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </section>
      ))}

      {visibles.length ? <p className="mt-8 text-center text-sm text-carbon-500">{nota}</p> : null}
    </div>
  );
}
