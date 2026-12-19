import Link from "next/link";
import { loadPage } from "@/lib/content";
import Blocks from "@/components/Blocks";
import { FillPhoto } from "@/components/Photo";

export default function Home() {
  const { meta, blocks } = loadPage("home");
  return (
    <>
      <section className="hero-home">
        <FillPhoto src={meta.hero} alt="Sunset over a Muskoka lake, the sky reflected in still water" priority />
        <div className="hero-home-text gutter">
          <h1>{meta.title}</h1>
          <p className="hero-sub">{meta.subtitle}</p>
          <p className="hero-eyebrow">{meta.eyebrow}</p>
        </div>
      </section>

      <div className="flow gutter" style={{ paddingBottom: 0 }}>
        <div className="home-intro">
          <p>{meta.description}</p>
          <p className="meeting">Meeting life not from what is missing, but from the wholeness already present.</p>
          <div className="button-row">
            <Link className="button" href="/connect">An Invitation to Connect</Link>
          </div>
        </div>
      </div>

      <Blocks blocks={blocks} />
    </>
  );
}
