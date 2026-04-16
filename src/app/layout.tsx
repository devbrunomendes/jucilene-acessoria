import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Jucilene Assessoria | Residência e Cidadania no Paraguai",
  description:
    "Assessoria especializada em imigração para o Paraguai. Residência permanente e cidadania paraguaia com segurança, agilidade e transparência. +2.400 processos concluídos.",
  keywords: "assessoria imigração paraguai, residência paraguai, cidadania paraguaia, viver no paraguai, documentos paraguai",
  openGraph: {
    title: "Jucilene Assessoria | Residência e Cidadania no Paraguai",
    description: "Especialistas em imigração paraguaia. Processo seguro, transparente e ágil.",
    locale: "pt_BR",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="pt-BR"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-[#0a0e1a]">{children}</body>
    </html>
  );
}
