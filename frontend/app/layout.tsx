import type { Metadata } from "next";
import "./globals.css";
import AppShell from "../components/app-shell";
import SfxLayer from "../components/sfx-layer";

export const metadata: Metadata = {
  title: "PathPilotAI Travel - AI Booking",
  description: "AI Booking Assistant",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="dark">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Geist:wght@400;500;600;700&family=JetBrains+Mono:wght@400;500;700&display=swap"
          rel="stylesheet"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="font-body-base antialiased h-screen overflow-hidden flex">
        <AppShell>{children}</AppShell>
        <SfxLayer />
      </body>
    </html>
  );
}