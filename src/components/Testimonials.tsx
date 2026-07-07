import { Star, Quote } from "lucide-react";
import Reveal from "./Reveal";

const testimonials = [
  {
    name: "Louise Andersen",
    role: "Privatkunde, Frederiksberg",
    quote:
      "Fantastisk service fra start til slut. Vinduerne har aldrig set bedre ud, og drengene var både venlige og professionelle.",
  },
  {
    name: "Thomas Berg",
    role: "Kontorchef, Ørestad",
    quote:
      "Vi har haft en fast aftale med KlarVinduer i over et år. Altid til tiden og et resultat, der imponerer vores gæster.",
  },
  {
    name: "Sofie Kristensen",
    role: "Privatkunde, Hellerup",
    quote:
      "Nemt at bestille, hurtig respons på tilbud, og prisen holdt hele vejen. Kan varmt anbefales til andre husejere.",
  },
];

export default function Testimonials() {
  return (
    <section id="anmeldelser" className="py-24 lg:py-32">
      <div className="mx-auto max-w-6xl px-6">
        <Reveal className="mx-auto max-w-2xl text-center">
          <span className="text-sm font-semibold uppercase tracking-widest text-primary">
            Anmeldelser
          </span>
          <h2 className="mt-4 text-3xl font-bold leading-tight text-navy sm:text-4xl">
            Det siger vores kunder
          </h2>
        </Reveal>

        <div className="mt-16 grid grid-cols-1 gap-6 md:grid-cols-3">
          {testimonials.map((testimonial, i) => (
            <Reveal key={testimonial.name} delay={i * 0.1}>
              <figure className="flex h-full flex-col rounded-3xl bg-white p-8 shadow-sm ring-1 ring-navy/5">
                <Quote className="text-primary/30" size={32} />
                <div className="mt-4 flex gap-1">
                  {Array.from({ length: 5 }).map((_, idx) => (
                    <Star
                      key={idx}
                      size={16}
                      className="fill-primary text-primary"
                    />
                  ))}
                </div>
                <blockquote className="mt-4 flex-1 leading-relaxed text-navy-soft">
                  &ldquo;{testimonial.quote}&rdquo;
                </blockquote>
                <figcaption className="mt-6 border-t border-navy/5 pt-4">
                  <p className="font-semibold text-navy">
                    {testimonial.name}
                  </p>
                  <p className="text-sm text-navy-soft">{testimonial.role}</p>
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
