import type { Metadata, Viewport } from "next";
import { Cormorant_Garamond, Jost } from "next/font/google";
import "./globals.css";
import Music from "@/components/Music";
import { site } from "@/lib/site";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

const cormorant = Cormorant_Garamond({
  subsets: ["latin", "latin-ext"],
  weight: ["300", "400", "500"],
  style: ["normal", "italic"],
  variable: "--font-cormorant",
  display: "swap",
});

const jost = Jost({
  subsets: ["latin", "latin-ext"],
  weight: ["300", "400", "500"],
  variable: "--font-jost",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: `${site.practice} · ${site.name}`,
    template: `%s · ${site.practice}`,
  },
  description:
    "A space for personal guidance, spiritual exploration, life transitions, meaningful connection and creative possibility. Dorota Klimowicz, Integrative Life & Spiritual Guide.",
  robots: site.preview ? { index: false, follow: false } : undefined,
};

export const viewport: Viewport = { themeColor: "#f6eeea" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-CA" className={`${cormorant.variable} ${jost.variable}`}>
      <body>
        {site.preview && <div className="preview-note">Private preview · first draft</div>}
        <Header />
        <main>{children}</main>
        <Footer />
        {process.env.VERCEL_ENV !== "production" && <Music />}
      </body>
    </html>
  );
}
