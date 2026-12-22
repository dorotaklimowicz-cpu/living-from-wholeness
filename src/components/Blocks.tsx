import { Allura } from "next/font/google";
import EmailOptions from "./EmailOptions";
import fs from "node:fs";
import path from "node:path";
import Link from "next/link";
import Image from "next/image";
import type { Block } from "@/lib/content";
import { nav, series, immersionRates, retreatPrices, sessions, site } from "@/lib/site";
import { Photo, isPortrait } from "./Photo";

const handwriting = Allura({ weight: "400", subsets: ["latin"], display: "swap", preload: false });

function Special({ name, intro }: { name: string; intro?: Block[] }) {
  switch (name) {
    case "home-welcome":
      return (
        <>
          <section className="welcome" aria-labelledby="welcome-title">
            <div className="welcome-text">
              <h2 className="line-big" id="welcome-title">Welcome.</h2>
              <p>Whatever has brought you here, there is room for you.</p>
            </div>
            <div className="welcome-intro">
              <Photo src="welcome.jpg" alt="Dorota smiling outdoors" sizesAttr="(max-width: 428px) 56vw, (max-width: 736px) 240px, (max-width: 920px) 34vw, 300px" />
              <div className="welcome-copy">
                {intro?.map((block, i) => block.type === "p" && <p key={i}>{block.text}</p>)}
              </div>
            </div>
          </section>
          <div className="ornament" aria-hidden="true"><span /></div>
        </>
      );

    case "audio": {
      const file = "the-warmth-of-the-cup-3.m4a";
      const hasAudio = fs.existsSync(path.join(process.cwd(), "public", "audio", file));
      return (
        <section className="audio-card" aria-labelledby="welcome-audio">
          <p className="eyebrow">A Moment with Dorota</p>
          <h2 id="welcome-audio">The Warmth of the Cup</h2>
          <p>A spoken invitation into the sacredness of ordinary life.</p>
          {hasAudio ? (
            <audio controls preload="none" src={`/audio/${file}`} />
          ) : (
            <div className="draft-slot"><span className="play-dot" aria-hidden="true" />The Warmth of the Cup · 1:27</div>
          )}
        </section>
      );
    }

    case "explore":
      return (
        <section className="explore" aria-labelledby="explore-title">
          <h2 id="explore-title">Explore</h2>
          <div className="explore-grid">
            {nav.filter((n) => n.image).map((n) => (
              <Link key={n.href} href={n.href} className="explore-card">
                <div className="frame">
                  <Image src={`/images/${n.image}`} alt="" fill sizes="(max-width: 640px) 100vw, 340px" />
                </div>
                <span className="label">{n.label}</span>
                <span className="note">{n.note}</span>
              </Link>
            ))}
          </div>
          <p className={`photography-credit ${handwriting.className}`}>
            Much of the photography throughout this website has been lovingly offered by Anne-Marie, whose eye for beauty is a gift in itself.
          </p>
        </section>
      );

    case "guidance-link":
      return <div className="button-row"><Link className="button" href="/working-together#encounters">Explore encounters &amp; fees</Link></div>;

    case "first-encounter":
      return <p className="line">{sessions[0].name} · {sessions[0].length} · {sessions[0].price} CAD</p>;

    case "series":
      return <>
        <p className="currency-note">All prices in Canadian dollars</p>
        <div className="sessions">
          {series.map(s => <article key={s.name} className="session">
            <h3>{s.name}</h3>
            <div className="meta"><span>Total</span><span className="price">{s.price}</span></div>
            <p>{s.text}</p>
          </article>)}
        </div>
      </>;

    case "immersions":
      return <div className="table-wrap">
        <table className="price-table immersion-table">
          <caption>Totals in Canadian dollars</caption>
          <thead><tr><th scope="col">Duration</th><th scope="col">Daily accompaniment</th><th scope="col">Deep private immersion</th></tr></thead>
          <tbody>{immersionRates.map(([time, daily, deep]) => <tr key={time}><th scope="row">{time}</th><td>{daily}</td><td>{deep}</td></tr>)}</tbody>
        </table>
      </div>;

    case "inquire":
      return <div className="button-row"><Link className="button" href="/connect">Connect with Dorota</Link></div>;

    case "sessions":
      return (
        <>
          <div className="sessions">
            {sessions.map((s) => (
              <article key={s.name} className="session">
                <h3>{s.name}</h3>
                <div className="meta"><span>{s.length}</span><span className="price">{s.price}</span></div>
                <p>{s.text}</p>
              </article>
            ))}
          </div>
          <p className="currency-note">Prices in Canadian dollars.</p>
        </>
      );

    case "retreat-prices":
      return (
        <div className="table-wrap">
          <table className="price-table">
            <caption className="sr-only">Retreat investment in Canadian dollars</caption>
            <thead>
              <tr><th scope="col">Retreat size</th>{retreatPrices.columns.map((c) => <th key={c} scope="col">{c}</th>)}</tr>
            </thead>
            <tbody>
              {retreatPrices.rows.map((r) => (
                <tr key={r.size}>
                  <th scope="row">{r.size}</th>
                  {r.prices.map((p, i) => {
                    const [amount, ...rest] = p.split(" ");
                    return <td key={i}>{amount}{rest.length > 0 && <small> {rest.join(" ")}</small>}</td>;
                  })}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      );

    case "retreat-interest":
      return <div className="contact-block"><EmailOptions retreat /></div>;

    case "constellation":
      return (
        <div className="constellation">
          {[
            ["Photographic expression", "Images that invite us to see differently."],
            ["Music and sound", "Music that accompanies a moment of contemplation."],
            ["Artistic expression", "Art from those whose gifts I cherish."],
            ["Wisdom and innovation", "Contemplatives, educators and innovators devoted to the flourishing of life."],
          ].map(([title, text]) => (
            <div key={title} className="gift">
              <span className="star" aria-hidden="true">✦</span>
              <h3>{title}</h3>
              <p>{text}</p>
              <span className="placeholder-tag">Introductions to come</span>
            </div>
          ))}
        </div>
      );

    case "contact":
      return (
        <div className="contact-block">
          <EmailOptions />
        </div>
      );

    case "signature":
      return <p className="signature"><small>With love,</small>Dorota</p>;

    case "contact-signature":
      return (
        <p className="signature" style={{ textAlign: "center" }}>
          <small>Warmly,</small>Dorota Klimowicz
          <small style={{ marginTop: "0.6rem" }}>{site.role} · {site.practice}</small>
        </p>
      );

    default:
      return null;
  }
}

export default function Blocks({ blocks }: { blocks: Block[] }) {
  // Keep the opening paragraphs in the editable homepage Markdown.
  const intro: Block[] = [];
  if (blocks[0]?.type === "special" && blocks[0].name === "home-welcome") {
    for (const block of blocks.slice(1, 4)) {
      if (block.type !== "p") break;
      intro.push(block);
    }
  }
  return (
    <div className="flow gutter">
      {blocks.map((b, i) => {
        if (i > 0 && i <= intro.length) return null;
        switch (b.type) {
          case "h2": return <h2 key={i} id={b.text === "Individual Guidance" ? "encounters" : undefined}>{b.text}</h2>;
          case "h3": return <h3 key={i}>{b.text}</h3>;
          case "p": return <p key={i}>{b.text}</p>;
          case "line": return <p key={i} className="line">{b.text}</p>;
          case "list": return <ul key={i}>{b.items.map((t, j) => <li key={j}>{t}</li>)}</ul>;
          case "image":
            return (
              <figure key={i} className={`figure${b.wide && !isPortrait(b.src) ? " wide" : ""}${isPortrait(b.src) ? " portrait" : ""}`}>
                <Photo src={b.src} alt={b.caption} sizesAttr={b.wide ? "(max-width: 1100px) 100vw, 1024px" : undefined} />
                {b.caption && <figcaption>{b.caption}</figcaption>}
              </figure>
            );
          case "special": return <Special key={i} name={b.name} intro={i === 0 ? intro : undefined} />;
        }
      })}
    </div>
  );
}
