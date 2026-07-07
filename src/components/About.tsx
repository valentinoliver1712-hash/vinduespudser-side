import Image from "next/image";
import { Heart, Leaf, Clock } from "lucide-react";
import Reveal from "./Reveal";

const founders = [
  {
    name: "Oliver Mortensen",
    role: "Medstifter & daglig leder",
    image: "/oliver.jpg",
  },
  {
    name: "Anders Holm",
    role: "Medstifter & driftsansvarlig",
    initials: "AH",
  },
];

const values = [
  { icon: Heart, text: "Personlig service med øje for detaljer" },
  { icon: Leaf, text: "Miljøvenlige rengøringsmidler" },
  { icon: Clock, text: "Altid til tiden, altid pålidelige" },
];

export default function About() {
  return (
    <section id="om-os" className="py-24 lg:py-32">
      <div className="mx-auto max-w-6xl px-6">
        <div className="grid grid-cols-1 gap-16 lg:grid-cols-2 lg:items-center">
          <Reveal direction="right">
            <div className="grid grid-cols-2 gap-4">
              {founders.map((founder, i) => (
                <div key={founder.name} className="text-center">
                  <div
                    role="img"
                    aria-label={`Portræt af ${founder.name}, ${founder.role}`}
                    className={`relative flex aspect-square w-full items-center justify-center overflow-hidden rounded-3xl shadow-lg shadow-navy/10 ${
                      founder.image
                        ? "bg-primary-light"
                        : "bg-gradient-to-br from-navy to-primary-dark"
                    } ${i === 1 ? "mt-8" : ""}`}
                  >
                    {founder.image ? (
                      <Image
                        src={founder.image}
                        alt={`Portræt af ${founder.name}`}
                        fill
                        sizes="(max-width: 1024px) 45vw, 20vw"
                        className="object-cover"
                      />
                    ) : (
                      <span className="text-4xl font-bold text-white/90">
                        {founder.initials}
                      </span>
                    )}
                  </div>
                  <p className="mt-4 font-semibold text-navy">
                    {founder.name}
                  </p>
                  <p className="text-sm text-navy-soft">{founder.role}</p>
                </div>
              ))}
            </div>
          </Reveal>

          <Reveal direction="left" delay={0.1}>
            <span className="text-sm font-semibold uppercase tracking-widest text-primary">
              Om os
            </span>
            <h2 className="mt-4 text-3xl font-bold leading-tight text-navy sm:text-4xl">
              To venner, én passion for pletfrie vinduer
            </h2>
            <p className="mt-6 text-lg leading-relaxed text-navy-soft">
              KlarVinduer blev grundlagt af Oliver og Anders, der delte en
              simpel idé: vinduespudsning skal være grundig, pålidelig og til
              at stole på. I dag hjælper vi hundredvis af private og
              erhvervskunder med at se verden lidt klarere &mdash; ét vindue
              ad gangen.
            </p>

            <ul className="mt-8 space-y-4">
              {values.map(({ icon: Icon, text }) => (
                <li key={text} className="flex items-center gap-4">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-primary-light text-primary">
                    <Icon size={20} />
                  </span>
                  <span className="font-medium text-navy">{text}</span>
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
