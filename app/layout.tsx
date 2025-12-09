import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Heitor TCK | Cloud9 Streamer",
  description: "Radiante todos os atos, streamer profissional pela Cloud9 e maior bíceps do radiante. Gameplay competitivo, VOD review e conteúdo exclusivo de Valorant.",
  keywords: ["Heitor TCK", "TCK10", "Cloud9", "Valorant", "Streamer", "Gaming", "Esports"],
  authors: [{ name: "Heitor TCK" }],
  openGraph: {
    title: "Heitor TCK | Cloud9 Streamer",
    description: "Radiante todos os atos, streamer profissional pela Cloud9 e maior bíceps do radiante.",
    type: "website",
    locale: "pt_BR",
    siteName: "Heitor TCK",
  },
  twitter: {
    card: "summary_large_image",
    title: "Heitor TCK | Cloud9 Streamer",
    description: "Radiante todos os atos, streamer profissional pela Cloud9.",
    creator: "@tck10_",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR">
      <body className={`${inter.className} bg-gray-950 text-gray-100 antialiased`}>
        {children}
      </body>
    </html>
  );
}

