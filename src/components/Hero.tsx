"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowRight, ShieldCheck, Star } from "lucide-react";

export default function Hero() {
  return (
    <section
      id="hero"
      className="relative overflow-hidden pt-40 pb-24 lg:pt-48 lg:pb-32"
    >
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-10 bg-gradient-to-b from-primary-light via-white to-white"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute -top-32 -right-32 -z-10 h-96 w-96 rounded-full bg-primary/20 blur-3xl"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute top-1/2 -left-40 -z-10 h-80 w-80 rounded-full bg-primary/10 blur-3xl"
      />

      <div className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-16 px-6 lg:grid-cols-2">
        <div>
          <motion.span
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center gap-2 rounded-full bg-white px-4 py-2 text-sm font-medium text-primary shadow-sm ring-1 ring-primary/10"
          >
            <ShieldCheck size={16} />
            Forsikret &amp; kvalitetsgaranti
          </motion.span>

          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="mt-6 text-4xl font-bold leading-tight tracking-tight text-navy sm:text-5xl lg:text-6xl"
          >
            Krystalklare vinduer,
            <br />
            <span className="text-primary">hver eneste gang.</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="mt-6 max-w-md text-lg leading-relaxed text-navy-soft"
          >
            Vi gør rent hos private og erhverv i hele hovedstadsområdet.
            Pletfrit resultat, faste priser og et smil på arbejdet.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.3 }}
            className="mt-10 flex flex-wrap items-center gap-4"
          >
            <a
              href="#kontakt"
              className="group inline-flex items-center gap-2 rounded-full bg-primary px-7 py-4 text-base font-semibold text-white shadow-lg shadow-primary/25 transition-all hover:bg-primary-dark hover:shadow-xl hover:shadow-primary/30 active:scale-95"
            >
              Få et gratis tilbud
              <ArrowRight
                size={18}
                className="transition-transform group-hover:translate-x-1"
              />
            </a>
            <a
              href="#services"
              className="inline-flex items-center gap-2 rounded-full px-7 py-4 text-base font-semibold text-navy transition-colors hover:text-primary"
            >
              Se vores ydelser
            </a>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.7, delay: 0.4 }}
            className="mt-12 flex items-center gap-4"
          >
            <div className="flex -space-x-1">
              {[0, 1, 2, 3, 4].map((i) => (
                <Star
                  key={i}
                  size={18}
                  className="fill-primary text-primary"
                />
              ))}
            </div>
            <p className="text-sm text-navy-soft">
              <span className="font-semibold text-navy">4,9/5</span> baseret
              på 200+ tilfredse kunder
            </p>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, scale: 0.94 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="relative"
        >
          <div className="relative aspect-[4/5] w-full overflow-hidden rounded-[2rem] bg-white shadow-2xl shadow-navy/20">
            <Image
              src="/teamet-team.jpg"
              alt="Illustration af de to KlarVinduer-medarbejdere med skraber og klud"
              fill
              priority
              sizes="(max-width: 1024px) 90vw, 40vw"
              className="object-contain p-6"
            />
          </div>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.6 }}
            className="glass absolute -bottom-6 -left-6 hidden rounded-2xl px-6 py-4 shadow-xl sm:block"
          >
            <p className="text-2xl font-bold text-navy">500+</p>
            <p className="text-sm text-navy-soft">Rengjorte ejendomme</p>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
