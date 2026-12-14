import type { Metadata } from "next";
import { PageHero, TreatmentCard, DemoNote } from "@/components/ui";
import { treatments } from "@/lib/data";
import { img } from "@/lib/site";

export const metadata: Metadata = { title: "Treatments", description: "Massage, aromatherapy, hot stone, Ayurvedic and facial treatments with sample durations and prices (fictional demo)." };

export default function Services() {
  return (
    <>
      <PageHero title="Treatments" intro="Six signature therapies. Not sure which suits you? Tell us how you feel and we will recommend one." image={img.massage} />
      <section className="container-x py-20">
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">{treatments.map((t) => <TreatmentCard key={t.slug} t={t} detailed />)}</div>
        <DemoNote>All prices are in USD and are fictional sample prices for this demo.</DemoNote>
      </section>
    </>
  );
}
