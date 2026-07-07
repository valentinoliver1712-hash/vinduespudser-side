import { Sparkles } from "lucide-react";
import { FacebookIcon, InstagramIcon, LinkedinIcon } from "./SocialIcons";

const openingHours = [
  { day: "Mandag - fredag", hours: "07:00 - 17:00" },
  { day: "Lørdag", hours: "09:00 - 14:00" },
  { day: "Søndag", hours: "Lukket" },
];

const links = [
  { href: "#om-os", label: "Om os" },
  { href: "#services", label: "Ydelser" },
  { href: "#proces", label: "Proces" },
  { href: "#priser", label: "Priser" },
  { href: "#anmeldelser", label: "Anmeldelser" },
  { href: "#kontakt", label: "Kontakt" },
];

const socials = [
  { icon: FacebookIcon, href: "https://facebook.com", label: "Facebook" },
  { icon: InstagramIcon, href: "https://instagram.com", label: "Instagram" },
  { icon: LinkedinIcon, href: "https://linkedin.com", label: "LinkedIn" },
];

export default function Footer() {
  return (
    <footer className="bg-navy text-white">
      <div className="mx-auto max-w-6xl px-6 py-16">
        <div className="grid grid-cols-1 gap-12 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <a href="#" className="flex items-center gap-2 text-lg font-semibold text-white">
              <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-primary text-white">
                <Sparkles size={18} strokeWidth={2.5} />
              </span>
              KlarVinduer
            </a>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-white/60">
              Professionel vinduespudsning til private og erhverv i
              Storkøbenhavn. Krystalklare vinduer, hver gang.
            </p>
            <div className="mt-6 flex gap-3">
              {socials.map(({ icon: Icon, href, label }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="flex h-10 w-10 items-center justify-center rounded-full bg-white/10 text-white transition-colors hover:bg-primary"
                >
                  <Icon size={18} />
                </a>
              ))}
            </div>
          </div>

          <div>
            <h3 className="text-sm font-semibold uppercase tracking-widest text-white/50">
              Navigation
            </h3>
            <ul className="mt-5 space-y-3">
              {links.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-sm text-white/70 transition-colors hover:text-white"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-semibold uppercase tracking-widest text-white/50">
              Kontakt
            </h3>
            <ul className="mt-5 space-y-3 text-sm text-white/70">
              <li>+45 12 34 56 78</li>
              <li>kontakt@klarvinduer.dk</li>
              <li>Vinduesvej 12, 2100 København Ø</li>
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-semibold uppercase tracking-widest text-white/50">
              Åbningstider
            </h3>
            <ul className="mt-5 space-y-3 text-sm text-white/70">
              {openingHours.map((item) => (
                <li key={item.day} className="flex justify-between gap-4">
                  <span>{item.day}</span>
                  <span className="font-medium text-white">{item.hours}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-16 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-8 text-sm text-white/50 sm:flex-row">
          <p>&copy; {new Date().getFullYear()} KlarVinduer. Alle rettigheder forbeholdes.</p>
          <p>CVR: 12345678</p>
        </div>
      </div>
    </footer>
  );
}
