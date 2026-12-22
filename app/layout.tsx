import "./globals.css";
import Link from "next/link";
import { IBM_Plex_Sans } from "next/font/google";
import Header from "@/components/Header";

const plex = IBM_Plex_Sans({ subsets: ["latin"], weight: ["400", "600"], variable: "--font-plex" });
export const metadata = { title: "Charvex Global LLP", description: "Software services from Charvex Global LLP." };

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={plex.variable}>
      <body>
        <Header />
        <main>{children}</main>
        <footer className="bg-ink py-12 text-white">
          <div className="wrap grid3">
            <p><strong>Charvex Global LLP</strong><br />[Registered address to be confirmed]</p>
            <p className="flex flex-col gap-2">
              <Link href="/about">About us</Link><Link href="/services">Services</Link><Link href="/contact">Contact</Link>
            </p>
            <p className="flex flex-col gap-2">
              <Link href="/privacy">Privacy policy</Link><Link href="/terms">Terms of use</Link>
            </p>
          </div>
        </footer>
      </body>
    </html>
  );
}
