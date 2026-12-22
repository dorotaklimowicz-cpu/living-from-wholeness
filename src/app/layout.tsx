import type { Metadata, Viewport } from "next";
import { Cormorant_Garamond, Jost, Lora } from "next/font/google";
import "./globals.css";
import Music from "@/components/Music";
import { site } from "@/lib/site";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

const cormorant = Cormorant_Garamond({
  subsets: ["latin", "latin-ext"],
  weight: ["300", "400", "500", "600"],
  style: ["normal", "italic"],
  variable: "--font-cormorant",
  display: "swap",
});

const lora = Lora({
  subsets: ["latin"],
  weight: "400",
  style: "italic",
  variable: "--font-lora",
  display: "swap",
});

const jost = Jost({
  subsets: ["latin", "latin-ext"],
  weight: ["300", "400", "500"],
  variable: "--font-jost",
  display: "swap",
});

const playlist = [
  {
    "title": "Supra (Ascension & Transformation XXV)",
    "url": "/audio/soundtrackish/01-supra-ascension-transformation-xxv.mp3"
  },
  {
    "title": "Ancient Children",
    "url": "/audio/soundtrackish/02-ancient-children.mp3"
  },
  {
    "title": "After All Chips Fall",
    "url": "/audio/soundtrackish/03-after-all-chips-fall.mp3"
  },
  {
    "title": "Unscrupulous Geometries",
    "url": "/audio/soundtrackish/04-unscrupulous-geometries.mp3"
  },
  {
    "title": "Vimana Diaries",
    "url": "/audio/soundtrackish/05-vimana-diaries.mp3"
  },
  {
    "title": "Front Door",
    "url": "/audio/soundtrackish/06-front-door.mp3"
  },
  {
    "title": "Mad Light Three",
    "url": "/audio/soundtrackish/07-mad-light-three.mp3"
  },
  {
    "title": "Defying Empire (i)",
    "url": "/audio/soundtrackish/08-defying-empire-i.mp3"
  },
  {
    "title": "Serioustones",
    "url": "/audio/soundtrackish/09-serioustones.mp3"
  }
];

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
    <html lang="en-CA" className={`${cormorant.variable} ${jost.variable} ${lora.variable}`}>
      <body>
        {site.preview && <div className="preview-note">Private preview · first draft</div>}
        <Header />
        <main>{children}</main>
        <Footer />
        <Music tracks={playlist} />
      </body>
    </html>
  );
}
