import type { Metadata } from "next";
import { Instrument_Serif, Sora } from "next/font/google";
import { SmoothScroll } from "@/components/smooth-scroll";
import "./globals.css";

const instrumentSerif = Instrument_Serif({
  variable: "--font-instrument-serif",
  subsets: ["latin"],
  weight: ["400"],
  style: ["normal", "italic"],
});

const sora = Sora({
  variable: "--font-sora",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Teatro Konoba — Zadar | Konoba u dvorištu starog grada",
  description:
    "Teatro Konoba u srcu starog Zadra — konoba u sunčanom kamenom dvorištu uz crkvu, s dalmatinskom i mediteranskom kuhinjom. Sveže lignje, tuna, plodovi mora. 4.8★, 531 recenzija. Rezervirajte stol.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="hr"
      className={`${instrumentSerif.variable} ${sora.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <SmoothScroll>{children}</SmoothScroll>
      </body>
    </html>
  );
}
