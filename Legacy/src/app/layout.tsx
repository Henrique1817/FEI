import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "FEI Legacy | Feitos de passado, movidos ao futuro",
  description:
    "Experiencia imersiva do FEI Legacy celebrando o legado dos carros e projetos de engenharia.",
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
