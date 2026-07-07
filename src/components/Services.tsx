import {
  Home,
  Building2,
  Layers,
  Sparkles,
  Droplets,
  Warehouse,
} from "lucide-react";
import Reveal from "./Reveal";

const services = [
  {
    icon: Home,
    title: "Private vinduer",
    description:
      "Regelmæssig eller enkeltstående vinduespudsning til villaer, rækkehuse og lejligheder.",
  },
  {
    icon: Building2,
    title: "Erhverv & kontorer",
    description:
      "Faste aftaler til kontorbygninger, butikker og erhvervslejemål, der skal se professionelle ud.",
  },
  {
    icon: Layers,
    title: "Facaderens",
    description:
      "Skånsom rensning af facader, der fjerner skidt, alger og grønt belægning.",
  },
  {
    icon: Droplets,
    title: "Tagrender & nedløb",
    description:
      "Rensning af tagrender så regnvandet kan løbe frit, og fugtskader undgås.",
  },
  {
    icon: Warehouse,
    title: "Byggerengøring",
    description:
      "Grundig rengøring af vinduer efter ny- og ombygning, klar til indflytning.",
  },
  {
    icon: Sparkles,
    title: "Solcellepaneler",
    description:
      "Rensning af solcellepaneler for optimal effektivitet og længere levetid.",
  },
];

export default function Services() {
  return (
    <section id="services" className="bg-primary-light/40 py-24 lg:py-32">
      <div className="mx-auto max-w-6xl px-6">
        <Reveal className="mx-auto max-w-2xl text-center">
          <span className="text-sm font-semibold uppercase tracking-widest text-primary">
            Ydelser
          </span>
          <h2 className="mt-4 text-3xl font-bold leading-tight text-navy sm:text-4xl">
            Alt inden for glas og facade
          </h2>
          <p className="mt-6 text-lg leading-relaxed text-navy-soft">
            Uanset om det er dit hjem, din virksomhed eller en enkeltstående
            opgave, har vi løsningen.
          </p>
        </Reveal>

        <div className="mt-16 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((service, i) => (
            <Reveal key={service.title} delay={(i % 3) * 0.1}>
              <div className="group h-full rounded-3xl bg-white p-8 shadow-sm ring-1 ring-navy/5 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-primary/10">
                <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-primary-light text-primary transition-colors duration-300 group-hover:bg-primary group-hover:text-white">
                  <service.icon size={26} />
                </span>
                <h3 className="mt-6 text-xl font-semibold text-navy">
                  {service.title}
                </h3>
                <p className="mt-3 leading-relaxed text-navy-soft">
                  {service.description}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
