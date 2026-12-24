import type { Metadata, Viewport } from "next";
import { Archivo, Instrument_Serif, JetBrains_Mono, Reenie_Beanie } from "next/font/google";
import "./globals.css";

const instrument = Instrument_Serif({
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
  variable: "--font-instrument",
  display: "swap",
});

const jetbrains = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains",
  display: "swap",
});

const reenie = Reenie_Beanie({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-reenie",
  display: "swap",
});

const archivo = Archivo({
  subsets: ["latin"],
  axes: ["wdth"],
  variable: "--font-archivo",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://kaikermaciel.github.io"),
  title: "Kaike Maciel — a mesa",
  description:
    "Portfólio de Kaike Maciel, Assistente de IA na ClearIT. Pode mexer em tudo.",
  openGraph: {
    title: "Kaike Maciel — a mesa",
    description: "Assistente de IA na ClearIT. Pode mexer em tudo.",
    locale: "pt_BR",
    type: "website",
  },
};

export const viewport: Viewport = {
  themeColor: "#d8cdb6",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  const fonts = [instrument.variable, jetbrains.variable, reenie.variable, archivo.variable].join(" ");
  return (
    <html lang="pt-BR" className={fonts}>
      <body>
        <a className="skip-link" href="/direto">
          Pular para o modo direto (versão em texto)
        </a>
        {children}
      </body>
    </html>
  );
}
