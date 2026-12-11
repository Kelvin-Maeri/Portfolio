import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Kelvin Motari Maeri | IT & Systems Operations | Cybersecurity & SOC",
  description:
    "Portfolio of Kelvin Motari Maeri: IT support, network administration and cybersecurity (SOC) professional based in Kenya.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body>{children}</body>
    </html>
  );
}