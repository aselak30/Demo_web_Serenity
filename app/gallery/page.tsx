import type { Metadata } from "next";
import Image from "next/image";
import { PageHero, DemoNote } from "@/components/ui";
import { img } from "@/lib/site";

export const metadata: Metadata = { title: "Gallery", description: "Spa interiors, treatments and calm wellness spaces." };

const shots = [
  { src: img.hero, alt: "Candles and stones beside orchids", cls: "md:col-span-2 aspect-[16/10]" },
  { src: img.massage, alt: "Back massage in progress", cls: "aspect-[3/4]" },
  { src: img.spa, alt: "Spa towels and botanical oils", cls: "aspect-square" },
  { src: img.room, alt: "Private treatment room", cls: "aspect-[4/5]" },
  { src: img.calm, alt: "Relaxation area with soft light", cls: "md:col-span-2 aspect-[16/10]" },
];

export default function Gallery() {
  return (
    <>
      <PageHero title="Gallery" intro="Interiors, treatments and the quiet details that make a visit feel restorative." image={img.calm} />
      <section className="container-x py-20">
        <ul className="grid gap-4 md:grid-cols-3">
          {shots.map((s, i) => (
            <li key={i} className={`relative overflow-hidden rounded-2xl ${s.cls}`}>
              <Image src={s.src} alt={`${s.alt} (demo image)`} fill sizes="(min-width:768px) 33vw, 100vw" className="object-cover transition-transform duration-700 hover:scale-105" loading={i < 2 ? "eager" : "lazy"} />
            </li>
          ))}
        </ul>
        <DemoNote>Stock photography used for demonstration. Replace with your own studio photos before launch.</DemoNote>
      </section>
    </>
  );
}
