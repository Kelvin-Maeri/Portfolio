import type { Metadata } from "next";
import { Inter, Instrument_Serif, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

const instrument = Instrument_Serif({
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
  variable: "--font-instrument",
});

const jetbrains = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://kelvinmaeri.vercel.app"),
  verification: {
    google: "rxh2fTkVHumw6PWOEm_WyKRV2kP8zORhEevH5gHYApQ",
  },
  title: "Kelvin Motari Maeri | IT & Systems Operations | Cybersecurity & SOC",
  description:
    "Portfolio of Kelvin Motari Maeri: IT support, network administration and cybersecurity (SOC) professional based in Kenya.",
  openGraph: {
    title: "Kelvin Motari Maeri | IT & Systems Operations | Cybersecurity & SOC",
    description:
      "IT support, network administration and cybersecurity (SOC) professional based in Kenya.",
    type: "website",
    siteName: "Kelvin Motari Maeri",
  },
};
export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`dark ${inter.variable} ${instrument.variable} ${jetbrains.variable}`}
    >
      <body>{children}</body>
    </html>
  );
}