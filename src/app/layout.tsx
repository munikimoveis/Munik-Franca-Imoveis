import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: "Munik França Imóveis | Imóveis de Luxo em Curitiba",
    template: "%s | Munik França Imóveis",
  },
  description:
    "Há mais de 30 anos encontrando o imóvel ideal em Curitiba e região. Apartamentos, casas, terrenos e imóveis comerciais de alto padrão. CRECI F-24380.",
  keywords: [
    "imóveis curitiba",
    "apartamentos curitiba",
    "casas curitiba",
    "imóveis de luxo",
    "imobiliária curitiba",
    "munik frança",
    "comprar imóvel curitiba",
    "alugar imóvel curitiba",
    "terrenos curitiba",
    "alto padrão curitiba",
  ],
  authors: [{ name: "Munik França Imóveis" }],
  creator: "Munik França Imóveis",
  openGraph: {
    type: "website",
    locale: "pt_BR",
    url: "https://munikfrancaimoveis.com.br",
    siteName: "Munik França Imóveis",
    title: "Munik França Imóveis | Imóveis de Luxo em Curitiba",
    description:
      "Há mais de 30 anos encontrando o imóvel ideal em Curitiba e região. CRECI F-24380.",
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "Munik França Imóveis",
      },
    ],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR">
      <body>{children}</body>
    </html>
  );
}
