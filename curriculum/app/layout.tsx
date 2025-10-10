import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Gustavo Gonçalves da Costa - Engenheiro de Software",
  description: "Portfolio e currículo de Gustavo Gonçalves da Costa, estudante de Engenharia de Computação no Inteli com experiência em desenvolvimento back-end.",
  keywords: ["Gustavo Costa", "Engenheiro Software", "Desenvolvedor", "Inteli", "BTG Pactual", "React", "Next.js"],
  authors: [{ name: "Gustavo Gonçalves da Costa" }],
  openGraph: {
    title: "Gustavo Gonçalves da Costa - Engenheiro de Software",
    description: "Portfolio e currículo de Gustavo Gonçalves da Costa",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR">
      <body className={inter.className}>
        {children}
      </body>
    </html>
  );
}
