import type { Metadata } from "next";
import { Poppins } from "next/font/google";
import "./globals.css";

const poppins = Poppins({
  variable: "--font-poppins",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://klarvinduer.dk"),
  title: {
    default: "KlarVinduer | Professionel vinduespudsning",
    template: "%s | KlarVinduer",
  },
  description:
    "KlarVinduer tilbyder professionel vinduespudsning til private og erhverv. Krystalklare vinduer, faste lave priser og tilfredshedsgaranti. Få et gratis tilbud i dag.",
  keywords: [
    "vinduespudser",
    "vinduespudsning",
    "vinduesvask",
    "facaderens",
    "erhverv vinduespudsning",
    "vinduespudser København",
  ],
  openGraph: {
    title: "KlarVinduer | Professionel vinduespudsning",
    description:
      "Krystalklare vinduer, hver gang. Vi gør rent hos private og erhverv. Få et gratis, uforpligtende tilbud i dag.",
    locale: "da_DK",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="da" className={`${poppins.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col bg-white text-navy font-sans">
        {children}
      </body>
    </html>
  );
}
