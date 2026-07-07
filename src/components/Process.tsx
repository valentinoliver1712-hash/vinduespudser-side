import { PhoneCall, FileText, SprayCan, ThumbsUp } from "lucide-react";
import Reveal from "./Reveal";

const steps = [
  {
    icon: PhoneCall,
    step: "01",
    title: "Kontakt os",
    description:
      "Udfyld kontaktformularen eller ring til os. Fortæl os kort om opgaven.",
  },
  {
    icon: FileText,
    step: "02",
    title: "Få et tilbud",
    description:
      "Vi vender tilbage inden for 24 timer med et uforpligtende og gennemsigtigt tilbud.",
  },
  {
    icon: SprayCan,
    step: "03",
    title: "Vi udfører arbejdet",
    description:
      "Vores erfarne team møder op til aftalt tid og udfører opgaven med omhu.",
  },
  {
    icon: ThumbsUp,
    step: "04",
    title: "Din tilfredshed",
    description:
      "Vi går ikke, før du er tilfreds. Simpelt og enkelt — sådan skal det være.",
  },
];

export default function Process() {
  return (
    <section id="proces" className="py-24 lg:py-32">
      <div className="mx-auto max-w-6xl px-6">
        <Reveal className="mx-auto max-w-2xl text-center">
          <span className="text-sm font-semibold uppercase tracking-widest text-primary">
            Sådan foregår det
          </span>
          <h2 className="mt-4 text-3xl font-bold leading-tight text-navy sm:text-4xl">
            Fra kontakt til krystalklare vinduer
          </h2>
        </Reveal>

        <div className="relative mt-16 grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-4">
          <div
            aria-hidden
            className="absolute top-8 left-0 hidden h-px w-full bg-gradient-to-r from-transparent via-primary/30 to-transparent lg:block"
          />
          {steps.map((step, i) => (
            <Reveal key={step.step} delay={i * 0.1}>
              <div className="relative flex flex-col items-center text-center lg:items-start lg:text-left">
                <span className="relative z-10 flex h-16 w-16 items-center justify-center rounded-2xl bg-primary text-white shadow-lg shadow-primary/25">
                  <step.icon size={26} />
                </span>
                <span className="mt-5 text-sm font-bold tracking-widest text-primary">
                  {step.step}
                </span>
                <h3 className="mt-2 text-xl font-semibold text-navy">
                  {step.title}
                </h3>
                <p className="mt-3 leading-relaxed text-navy-soft">
                  {step.description}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
