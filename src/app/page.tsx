import Link from "next/link";
import { site } from "@/lib/site";
import { loadPage } from "@/lib/content";
import Blocks from "@/components/Blocks";
import { FillPhoto } from "@/components/Photo";

export const metadata = {
  title: { absolute: "Life & Spiritual Guidance in Ontario | Living from Wholeness" },
  description: loadPage("home").meta.description,
  alternates: { canonical: site.url },
};

export default function Home() {
  const { meta, blocks } = loadPage("home");
  return (
    <>
      <section className="hero-home">
        <FillPhoto src={meta.hero} alt="Wildflowers silhouetted against shimmering turquoise water" priority />
        <div className="hero-home-text gutter">
          <h1>{meta.title}</h1>
          <p className="hero-sub">{meta.subtitle}</p>
          <p className="hero-eyebrow">{meta.eyebrow}</p>
        </div>
      </section>

      <div className="flow gutter" style={{ paddingBottom: 0 }}>
        <div className="home-intro">
          <p>Personal and spiritual guidance for the life you live at home, in your work and in relationship with others.</p>
          <p className="meeting">We begin from wholeness. You are already part of the life that moves through each of us.</p>
          <div className="button-row">
            <Link className="button" href="/working-together">Explore working together</Link>
          </div>
        </div>
      </div>

      <Blocks blocks={blocks} />
    </>
  );
}
