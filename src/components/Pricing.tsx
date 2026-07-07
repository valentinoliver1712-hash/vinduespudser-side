import { Check } from "lucide-react";
import Reveal from "./Reveal";

const features = [
  "Fleksibel aftaleperiode",
  "Tilpasset omfang og hyppighed",
  "Fast kontaktperson",
  "Fakturering til virksomhed eller privat",
];

export default function Pricing() {
  return (
    <section id="priser" className="bg-primary-light/40 py-24 lg:py-32">
      <div className="mx-auto max-w-6xl px-6">
        <Reveal className="mx-auto max-w-2xl text-center">
          <span className="text-sm font-semibold uppercase tracking-widest text-primary">
            Priser
          </span>
          <h2 className="mt-4 text-3xl font-bold leading-tight text-navy sm:text-4xl">
            Gennemsigtige priser, ingen overraskelser
          </h2>
          <p className="mt-6 text-lg leading-relaxed text-navy-soft">
            Priserne er vejledende &ndash; kontakt os for et præcist tilbud
            tilpasset dine vinduer og behov.
          </p>
        </Reveal>

        <Reveal className="mx-auto mt-16 max-w-xl">
          <div className="relative flex flex-col rounded-3xl bg-navy p-10 text-white shadow-2xl shadow-navy/30">
            <h3 className="text-2xl font-semibold text-white">Erhverv & Privat</h3>
            <p className="mt-2 text-white/70">
              Faste aftaler til kontorer, butikker, ejendomme og private hjem.
            </p>

            <div className="mt-6 flex items-baseline gap-2">
              <span className="text-3xl font-bold text-white">
                Kontakt for tilbud
              </span>
              <span className="text-white/60">skræddersyet</span>
            </div>

            <ul className="mt-8 flex-1 space-y-4">
              {features.map((feature) => (
                <li key={feature} className="flex items-start gap-3">
                  <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-white/15 text-white">
                    <Check size={13} strokeWidth={3} />
                  </span>
                  <span className="text-white/90">{feature}</span>
                </li>
              ))}
            </ul>

            <a
              href="#kontakt"
              className="mt-8 inline-flex items-center justify-center rounded-full bg-primary px-6 py-3.5 text-sm font-semibold text-white transition-all hover:bg-primary-dark active:scale-95"
            >
              Få et tilbud
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
