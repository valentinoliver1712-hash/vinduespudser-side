"use client";

import { useState, type FormEvent } from "react";
import { motion } from "framer-motion";
import { Mail, Phone, MapPin, Send, CheckCircle2 } from "lucide-react";
import Reveal from "./Reveal";

const contactInfo = [
  { icon: Phone, label: "Telefon", value: "+45 12 34 56 78" },
  { icon: Mail, label: "Email", value: "kontakt@klarvinduer.dk" },
  { icon: MapPin, label: "Dækningsområde", value: "Storkøbenhavn & omegn" },
];

export default function Contact() {
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSubmitted(true);
  }

  return (
    <section id="kontakt" className="py-24 lg:py-32">
      <div className="mx-auto max-w-6xl px-6">
        <div className="grid grid-cols-1 gap-16 lg:grid-cols-5">
          <Reveal direction="right" className="lg:col-span-2">
            <span className="text-sm font-semibold uppercase tracking-widest text-primary">
              Kontakt
            </span>
            <h2 className="mt-4 text-3xl font-bold leading-tight text-navy sm:text-4xl">
              Klar til krystalklare vinduer?
            </h2>
            <p className="mt-6 text-lg leading-relaxed text-navy-soft">
              Udfyld formularen, så vender vi tilbage med et gratis og
              uforpligtende tilbud inden for 24 timer.
            </p>

            <ul className="mt-10 space-y-6">
              {contactInfo.map(({ icon: Icon, label, value }) => (
                <li key={label} className="flex items-start gap-4">
                  <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-primary-light text-primary">
                    <Icon size={20} />
                  </span>
                  <div>
                    <p className="text-sm text-navy-soft">{label}</p>
                    <p className="font-semibold text-navy">{value}</p>
                  </div>
                </li>
              ))}
            </ul>
          </Reveal>

          <Reveal
            direction="left"
            delay={0.1}
            className="lg:col-span-3"
          >
            <div className="rounded-3xl bg-white p-8 shadow-xl shadow-navy/5 ring-1 ring-navy/5 sm:p-10">
              {submitted ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="flex flex-col items-center justify-center py-12 text-center"
                >
                  <CheckCircle2 className="text-primary" size={48} />
                  <h3 className="mt-6 text-xl font-semibold text-navy">
                    Tak for din henvendelse!
                  </h3>
                  <p className="mt-2 max-w-sm text-navy-soft">
                    Vi har modtaget din besked og vender tilbage hurtigst
                    muligt.
                  </p>
                </motion.div>
              ) : (
                <form onSubmit={handleSubmit} className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="name"
                      className="mb-2 block text-sm font-medium text-navy"
                    >
                      Navn
                    </label>
                    <input
                      id="name"
                      name="name"
                      type="text"
                      required
                      placeholder="Dit fulde navn"
                      className="w-full rounded-xl border border-navy/10 bg-white px-4 py-3 text-navy placeholder:text-navy-soft/50 outline-none transition-colors focus:border-primary focus:ring-2 focus:ring-primary/20"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="phone"
                      className="mb-2 block text-sm font-medium text-navy"
                    >
                      Telefon
                    </label>
                    <input
                      id="phone"
                      name="phone"
                      type="tel"
                      required
                      placeholder="+45 12 34 56 78"
                      className="w-full rounded-xl border border-navy/10 bg-white px-4 py-3 text-navy placeholder:text-navy-soft/50 outline-none transition-colors focus:border-primary focus:ring-2 focus:ring-primary/20"
                    />
                  </div>

                  <div className="sm:col-span-2">
                    <label
                      htmlFor="email"
                      className="mb-2 block text-sm font-medium text-navy"
                    >
                      Email
                    </label>
                    <input
                      id="email"
                      name="email"
                      type="email"
                      required
                      placeholder="din@email.dk"
                      className="w-full rounded-xl border border-navy/10 bg-white px-4 py-3 text-navy placeholder:text-navy-soft/50 outline-none transition-colors focus:border-primary focus:ring-2 focus:ring-primary/20"
                    />
                  </div>

                  <div className="sm:col-span-2">
                    <label
                      htmlFor="address"
                      className="mb-2 block text-sm font-medium text-navy"
                    >
                      Adresse
                    </label>
                    <input
                      id="address"
                      name="address"
                      type="text"
                      placeholder="Gade, husnummer, by"
                      className="w-full rounded-xl border border-navy/10 bg-white px-4 py-3 text-navy placeholder:text-navy-soft/50 outline-none transition-colors focus:border-primary focus:ring-2 focus:ring-primary/20"
                    />
                  </div>

                  <div className="sm:col-span-2">
                    <label
                      htmlFor="message"
                      className="mb-2 block text-sm font-medium text-navy"
                    >
                      Besked
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      rows={4}
                      required
                      placeholder="Fortæl os om opgaven..."
                      className="w-full resize-none rounded-xl border border-navy/10 bg-white px-4 py-3 text-navy placeholder:text-navy-soft/50 outline-none transition-colors focus:border-primary focus:ring-2 focus:ring-primary/20"
                    />
                  </div>

                  <button
                    type="submit"
                    className="group inline-flex items-center justify-center gap-2 rounded-full bg-primary px-7 py-4 text-base font-semibold text-white shadow-lg shadow-primary/25 transition-all hover:bg-primary-dark hover:shadow-xl hover:shadow-primary/30 active:scale-95 sm:col-span-2"
                  >
                    Send henvendelse
                    <Send
                      size={18}
                      className="transition-transform group-hover:translate-x-1"
                    />
                  </button>
                </form>
              )}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
