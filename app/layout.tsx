import type { Metadata } from "next";
import { Inter } from "next/font/google";
import AppShell from "@/components/AppShell";
import AnimatedBackground from "@/components/AnimatedBackground";
import MascotWidget from "@/components/MascotWidget";
import { AuthProvider } from "@/components/AuthProvider";
import LayoutContent from "@/components/LayoutContent";
import "./globals.css";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter", weight: ["400", "700", "900"] });

export const metadata: Metadata = {
  title: "The Game Awaits",
  description: "A cinematic football scrollytelling experience."
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body className={inter.className}>
        <AuthProvider>
          <LayoutContent>
            <AnimatedBackground />
            <AppShell>{children}</AppShell>
            <MascotWidget />
          </LayoutContent>
        </AuthProvider>
      </body>
    </html>
  );
}
