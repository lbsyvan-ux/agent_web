import type { Metadata } from "next";
import "./globals.css";
import Sidebar from "@/components/Sidebar";

export const metadata: Metadata = {
  title: "OpenClaw — Agents IA Professionnels",
  description:
    "Déployez des agents IA spécialisés par métier. Secrétaire, comptable, développeur et plus. Chaque agent est déployé sur votre infrastructure dédiée.",
  keywords: "agent IA, intelligence artificielle, automatisation, OpenClaw, secrétaire IA, comptable IA",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fr">
      <body>
        <div className="app-layout">
          <Sidebar />
          <main className="main-content">
            <div className="bg-glow" />
            <div className="bg-glow-2" />
            {children}
          </main>
        </div>
      </body>
    </html>
  );
}
