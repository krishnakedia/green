import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { Navbar } from "@/components/sections/navbar";
import { Footer } from "@/components/sections/footer";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const viewport: Viewport = {
  themeColor: '#059669',
  width: 'device-width',
  initialScale: 1,
  maximumScale: 1,
};

export const metadata: Metadata = {
  title: "Canyon Greens - Premium Whole Spices & Grains from India",
  description: "Discover the finest collection of handpicked, all-natural spices at CanyonGreens. Backed by RD ORGANIC CIBO PVT LTD, we bring nature's best to your kitchen with 100% pure, natural, and aromatic herbs and seasonings.",
  keywords: "Indian spices, wholesale spices, natural spices, whole spices, millets, organic spices, masala, herb",
  manifest: "/manifest.json",
  appleWebApp: {
    capable: true,
    statusBarStyle: 'black-translucent',
    title: 'Canyon Greens',
  },
  openGraph: {
    title: "Canyon Greens - Premium Whole Spices & Grains from India",
    description: "Discover the finest collection of handpicked, all-natural spices from India",
    type: "website",
    locale: "en_IN",
  },
  twitter: {
    card: "summary_large_image",
    title: "Canyon Greens - Premium Whole Spices & Grains from India",
    description: "Discover the finest collection of handpicked, all-natural spices from India",
  },
  icons: {
    icon: [
      { url: "/icons/icon-192x192.png", sizes: "192x192", type: "image/png" },
      { url: "/icons/icon-512x512.png", sizes: "512x512", type: "image/png" },
    ],
    apple: "/icons/icon-192x192.png",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col bg-white">
        <Navbar />
        <main className="flex-grow">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
