import EmailOptions from "./EmailOptions";
import fs from "node:fs";
import path from "node:path";
import Link from "next/link";
import Image from "./SiteImage";
import type { Block } from "@/lib/content";
import { nav, series, sessions, site } from "@/lib/site";
import { Photo, isPortrait } from "./Photo";

function Special({ name, intro }: { name: string; intro?: Block[] }) {
  switch (name) {
    case "home-welcome":
      return (
        <>
          <section className="welcome" aria-labelledby="welcome-title">
            <div className="welcome-intro">
              <Photo src="welcome.jpg" alt="Dorota smiling outdoors" sizesAttr="(max-width: 428px) 42vw, (max-width: 736px) 180px, (max-width: 920px) 25vw, 220px" />
              <div className="welcome-copy">
                {intro?.map((block, i) => block.type === "p" && <p key={i}>{block.text}</p>)}
                <h2 id="welcome-title">I welcome you with all my heart.</h2>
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
        <section className="explore" aria-label="Website gallery">
          <div className="explore-grid">
            {nav.filter((n) => n.image).map((n) => (
              <Link key={n.href} href={n.href} className="explore-card">
                <div className="frame">
                  <Image src={`/images/${n.image}`} alt="" fill sizes="(max-width: 607px) min(288px, 82vw), (max-width: 1087px) 41vw, (max-width: 1256px) 20.5vw, 234px" />
                </div>
                <span className="label">{n.label}</span>
                <span className="note">{n.note}</span>
              </Link>
            ))}
          </div>
        </section>
      );

    case "guidance-link":
      return <div className="button-row"><Link className="button" href="/working-together#encounters">Explore encounters &amp; fees</Link></div>;

    case "first-encounter":
      return <p className="line">{sessions[0].name} · {sessions[0].length} · <span className="price">{sessions[0].price}</span> CAD</p>;

    case "inquire":
      return <div className="button-row"><Link className="button" href="/connect">Connect with Dorota</Link></div>;

    case "series":
    case "sessions": {
      const individual = name === "sessions";
      const offers = individual ? sessions : series;
      return (
        <div className="fee-list">
          {offers.map(offer => (
            <details key={offer.name}>
              <summary>
                <span className="fee-name">{offer.name}</span>
                <span className="fee-time">{"length" in offer ? String(offer.length) : "Total"}</span>
                <span className="fee-amount">{offer.price} CAD</span>
              </summary>
              <p>{offer.text}</p>
            </details>
          ))}
        </div>
      );
    }

    case "retreat-interest":
      return <div className="contact-block"><EmailOptions retreat /></div>;

    case "constellation":
      return (
        <>
          <div className="constellation">
            {[
              ["Photographic expression", "Images that invite us to see differently."],
              ["Music and sound", "Music that accompanies a moment of contemplation."],
              ["Artistic expression", "Art from those whose gifts I cherish."],
              ["The Healing Arts", "Honouring the innate intelligence of life."],
              ["Wisdom and innovation", "Contemplatives, educators and innovators devoted to the flourishing of life."],
            ].map(([title, text]) => (
              <div key={title} className="gift">
                <span className="star" aria-hidden="true">✦</span>
                <h3>{title}</h3>
                <p>{text}</p>
                {title === "Wisdom and innovation" ? (
                  <a className="gift-link" href="#david-p-cook">David P. Cook</a>
                ) : (
                  <span className="placeholder-tag">Introductions to come</span>
                )}
              </div>
            ))}
          </div>
          <article className="gift-profile" id="david-p-cook" aria-labelledby="david-cook-name">
            <h3 id="david-cook-name">David P. Cook</h3>
            <p>
              David is a teacher, coach and author who invites us to explore presence,
              embodiment and emotional freedom. His work draws on three decades of
              dance, embodiment and personal growth, deepened by more than a decade
              of Vipassana meditation and Jungian depth psychology. He created the
              Shadow Integration Technique and is the author of <em>Sit With It</em>.
            </p>
            <p className="gift-links">
              <a href="https://davidpcook.com/">Visit David’s website</a>
              <a href="https://a.co/d/0jf4FQXu"><em>Sit With It</em> on Amazon</a>
            </p>
          </article>
        </>
      );

    case "contact":
      return (
        <div className="contact-block">
          <EmailOptions />
        </div>
      );

    case "delight": return (<section className="delight" id="delight" aria-labelledby="delight-title"><svg className="sunrise" viewBox="0 0 60 60" fill="none" stroke="#ac8052" aria-hidden="true"><circle cx="30" cy="30" r="12"/><path d="M30 3v11" transform="rotate(0 30 30)"/><path d="M30 3v7" transform="rotate(10 30 30)"/><path d="M30 3v11" transform="rotate(20 30 30)"/><path d="M30 3v7" transform="rotate(30 30 30)"/><path d="M30 3v11" transform="rotate(40 30 30)"/><path d="M30 3v7" transform="rotate(50 30 30)"/><path d="M30 3v11" transform="rotate(60 30 30)"/><path d="M30 3v7" transform="rotate(70 30 30)"/><path d="M30 3v11" transform="rotate(80 30 30)"/><path d="M30 3v7" transform="rotate(90 30 30)"/><path d="M30 3v11" transform="rotate(100 30 30)"/><path d="M30 3v7" transform="rotate(110 30 30)"/><path d="M30 3v11" transform="rotate(120 30 30)"/><path d="M30 3v7" transform="rotate(130 30 30)"/><path d="M30 3v11" transform="rotate(140 30 30)"/><path d="M30 3v7" transform="rotate(150 30 30)"/><path d="M30 3v11" transform="rotate(160 30 30)"/><path d="M30 3v7" transform="rotate(170 30 30)"/><path d="M30 3v11" transform="rotate(180 30 30)"/><path d="M30 3v7" transform="rotate(190 30 30)"/><path d="M30 3v11" transform="rotate(200 30 30)"/><path d="M30 3v7" transform="rotate(210 30 30)"/><path d="M30 3v11" transform="rotate(220 30 30)"/><path d="M30 3v7" transform="rotate(230 30 30)"/><path d="M30 3v11" transform="rotate(240 30 30)"/><path d="M30 3v7" transform="rotate(250 30 30)"/><path d="M30 3v11" transform="rotate(260 30 30)"/><path d="M30 3v7" transform="rotate(270 30 30)"/><path d="M30 3v11" transform="rotate(280 30 30)"/><path d="M30 3v7" transform="rotate(290 30 30)"/><path d="M30 3v11" transform="rotate(300 30 30)"/><path d="M30 3v7" transform="rotate(310 30 30)"/><path d="M30 3v11" transform="rotate(320 30 30)"/><path d="M30 3v7" transform="rotate(330 30 30)"/><path d="M30 3v11" transform="rotate(340 30 30)"/><path d="M30 3v7" transform="rotate(350 30 30)"/></svg>
<h2 id="delight-title">The Art of Being Delighted by Life</h2>
<p className="wonder">What have you forgotten that you love?</p>
<p>And there I was, a little girl in Poland, walking along the river, singing into the handle of my skipping rope. I thought I was imagining the year ahead. I had forgotten how much I loved to sing.</p>
<div className="pair"><a href="/booklets/delighted.html" aria-label="Explore my booklet (20 pages)"><img src="/booklets/delighted.png" alt="" width="612" height="792"/>Explore my booklet</a><a href="/booklets/questions.html" aria-label="Explore the workbook (16 pages)"><img src="/booklets/questions.png" alt="" width="612" height="792"/>Explore the workbook</a></div>
<p style={{fontSize:"0.9rem",margin:"-0.8rem auto 1.8rem",textAlign:"center"}}><a href="/booklets/questions.html" style={{color:"var(--teal)",textDecoration:"underline",textUnderlineOffset:"4px"}}>Open the workbook to print or download</a></p>
<p>Take a question for a walk. Or bring one with you when we meet. Perhaps we’ll find the first page of your own little book together.</p></section>);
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
  const rendered = blocks.map((b, i) => {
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
          </figure>
        );
      case "special": return <Special key={i} name={b.name} intro={i === 0 ? intro : undefined} />;
    }
  });

  // Group marked passages without changing the order of the reading text.
  const rows = [];
  const marker = (b: Block, name: string) => b.type === "special" && b.name === name;
  for (let i = 0; i < blocks.length; i++) {
    if (marker(blocks[i], "orientation")) {
      const end = blocks.findIndex((b, n) => n > i && marker(b, "end-orientation"));
      if (end > i) {
        rows.push(
          <details className="orientation" key={i}>
            <summary>Professional Orientation</summary>
            {rendered.slice(i + 1, end)}
          </details>
        );
        i = end;
        continue;
      }
    }
    if (marker(blocks[i], "columns")) {
      const split = blocks.findIndex((b, n) => n > i && marker(b, "next-column"));
      const end = blocks.findIndex((b, n) => n > i && marker(b, "end-columns"));
      if (split > i && end > split) {
        const photo = blocks[split + 1]?.type === "image";
        rows.push(
          <div key={`pair-${i}`} className={photo ? "reading-pair with-photo" : "reading-pair"}>
            <div>{rendered.slice(i + 1, split)}</div>
            <div>{rendered.slice(split + 1, end)}</div>
          </div>
        );
        i = end;
        continue;
      }
    }
    rows.push(rendered[i]);
  }
  return <div className="flow gutter">{rows}</div>;
}

