import type { Metadata } from "next";
import { Inter } from "next/font/google";
import { Geist_Mono } from "next/font/google";
import { TooltipProvider } from "@/components/ui/tooltip";
import { RealtimeProvider } from "@/features/realtime/realtime-provider";
import { LayoutClient } from "@/components/layout/LayoutClient";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "ThermoCRM — Panel de Gestión",
  description:
    "CRM para servicios de climatización y calefacción en Argentina",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="es"
      className={`${inter.variable} ${geistMono.variable} dark h-full`}
      suppressHydrationWarning
    >
      <body className="flex min-h-full bg-[#0a0a0f] text-[#f1f1f5] antialiased">
        <TooltipProvider delay={300}>
          <RealtimeProvider>
            <LayoutClient>{children}</LayoutClient>
          </RealtimeProvider>
        </TooltipProvider>
      </body>
    </html>
  );
}
