import type { Metadata, Viewport } from "next";
import { Inter, Outfit } from "next/font/google";
import "./globals.css";
import { AuthProvider } from "@/context/AuthContext";
import { RideProvider } from "@/context/RideContext";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const outfit = Outfit({
  subsets: ["latin"],
  variable: "--font-outfit",
  display: "swap",
});

export const metadata: Metadata = {
  title: "KALYATRI — Production Ride-Hailing Platform (Bhubaneswar)",
  description: "Bhubaneswar's premier ride-hailing platform with real-time tracking, dynamic pricing, and verified driver partners.",
  manifest: "/manifest.json",
};

export const viewport: Viewport = {
  themeColor: "#FF5E1A",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} ${outfit.variable} dark`}>
      <body className="bg-brand-dark text-slate-100 min-h-screen flex flex-col font-sans antialiased">
        <AuthProvider>
          <RideProvider>{children}</RideProvider>
        </AuthProvider>
      </body>
    </html>
  );
}
