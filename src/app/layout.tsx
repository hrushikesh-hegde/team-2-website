import type { Metadata } from "next";
import { Plus_Jakarta_Sans, Space_Grotesk, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-plus-jakarta",
});

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--font-space-grotesk",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500", "700"],
  variable: "--font-jetbrains-mono",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://example.com"),
  title: {
    default: "Charvex Global LLP | Enterprise Software, 3D Web, AI & IoT Engineering",
    template: "%s | Charvex Global LLP",
  },
  description:
    "Charvex Global LLP engineers interactive 3D web platforms, mobile apps, custom ERP systems, applied AI & ML solutions, DevOps automation, and IoT telemetry portals.",
  keywords: [
    "Charvex Global LLP",
    "Enterprise Software Development",
    "3D WebGL Websites",
    "Next.js Development",
    "Custom ERP Systems",
    "AI and Machine Learning Solutions",
    "IoT Telemetry Solutions",
    "UI UX Design Studio",
  ],
  openGraph: {
    title: "Charvex Global LLP | Enterprise Software, 3D Web, AI & IoT Engineering",
    description:
      "Production-ready web platforms, mobile apps, AI/ML pipelines, custom ERPs, and interactive 3D digital experiences.",
    type: "website",
    locale: "en_US",
    siteName: "Charvex Global LLP",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${plusJakarta.variable} ${spaceGrotesk.variable} ${jetbrainsMono.variable}`}
    >
      <body className="min-h-screen bg-white font-sans text-slate-950 antialiased">
        <Header />
        <main className="pt-20">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
