import Link from "next/link";
import Galeria from "@/components/Galeria";
import { CtaReserva, JsonLd, PageHero } from "@/components/ui";
import { Ornamento } from "@/components/Illustrations";
import Bodegon from "@/components/Bodegon";
import { enlaces, galeria } from "@/lib/content";
import { breadcrumbSchema, pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "Galería: platos, tapas e interior",
  description: "Fotografías de los platos, tapas, especialidades, vinos e interior de La Botica de Ale, restaurante en Huelin, Málaga.",
  path: "/galeria",
});


export default function GaleriaPage() {
  return (
    <>
      <PageHero eyebrow="Galería" title="La botica, en imágenes" intro="Platos, tapas, especialidades, vinos, interior y ambiente de La Botica de Ale." />
      <section className="pb-24 pt-14">
        <div className="wrap">
          {galeria.fotos.length ? (
            <Galeria fotos={galeria.fotos} categorias={galeria.categorias} />
          ) : (
            <div className="reveal">
              <div className="etiqueta mx-auto max-w-2xl rounded-sm p-8 text-center sm:p-12">
                <Ornamento className="mx-auto w-40 text-oro" />
                <h2 className="mt-6 text-3xl font-medium text-carbon sm:text-4xl">Nuestra galería se está preparando</h2>
                <p className="mt-4 leading-relaxed text-carbon-600">Muy pronto podrás ver aquí fotografías reales de nuestros platos y del local. Mientras tanto, la mejor forma de conocernos es venir.</p>
                <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
                  <Link href="/reservas" className="btn-granate">Reservar mesa</Link>
                  <a href={enlaces.reservar} target="_blank" rel="noopener noreferrer" className="btn-linea">Ver el perfil en TheFork</a>
                </div>
              </div>
              <div className="mt-14 grid gap-4 sm:grid-cols-3" aria-hidden="true">
                {(["mesa", "bodega", "salon"] as const).map((v) => (
                  <div key={v} className="relative aspect-[4/5] overflow-hidden rounded-sm">
                    <Bodegon variante={v} className="absolute inset-0 h-full w-full" />
                  </div>
                ))}
              </div>
              <p className="mt-4 text-center text-sm text-carbon-500">Ilustraciones de la casa. Las fotografías del restaurante se publicarán aquí.</p>
            </div>
          )}
        </div>
      </section>
      <CtaReserva />
      <JsonLd data={breadcrumbSchema([{ name: "Galería", path: "/galeria" }])} />
    </>
  );
}
