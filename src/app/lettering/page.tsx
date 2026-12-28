import { Bodoni_Moda, Italiana, Cinzel } from "next/font/google";
import { site, nav } from "@/lib/site";
import Footer from "@/components/Footer";

const bodoni = Bodoni_Moda({weight:"500",subsets:["latin"],display:"swap"});
const italiana = Italiana({weight:"400",subsets:["latin"],display:"swap"});
const cinzel = Cinzel({weight:"500",subsets:["latin"],display:"swap"});

export const metadata = { title: "Dorota’s lettering study", robots: {index:false,follow:false} };

const faces = [
  {id:"current", label:"Cormorant Garamond", font:"var(--serif)", weight:500},
  {id:"bodoni", label:"Bodoni Moda", font:bodoni.style.fontFamily, weight:500},
  {id:"italiana", label:"Italiana", font:italiana.style.fontFamily, weight:400},
  {id:"cinzel", label:"Cinzel", font:cinzel.style.fontFamily, weight:500}
];

export default function Lettering() {
  return <div className="proof">
    <style>{`
    body:has(.proof) > :is(header,footer,aside,.preview-note) {display:none}
    .proof {text-align:center; padding-bottom:3rem}
    .proof h1 {font:400 clamp(2rem,4vw,3rem)/1.12 var(--serif);color:var(--teal);padding:1.35rem 0 .3rem}
    .proof .hint {font-size:1rem;line-height:1.4;padding:0 1rem;color:var(--rose-ink)}
    .proof .samples {display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:1.5rem;max-width:84rem;margin:1.25rem auto;padding:0 1.5rem}
    .proof article {min-width:0;box-shadow:0 0 0 1px var(--linen);border-radius:5px;overflow:hidden}
    .proof .choice {display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:.25rem;padding:.25rem 1rem;background:var(--deep-teal);color:var(--ivory);font-size:1rem}
    .proof .choice a {color:inherit;display:inline-flex;align-items:center;min-height:44px;text-underline-offset:.22em;font-size:.9rem}
    .proof .choice b {font-weight:400;letter-spacing:.08em;color:#ecd3a4;margin-right:.65rem}
    .proof .site-header {padding-bottom:1.15rem}
    .proof .strip {height:2rem;background:center 55% / cover url('/images/wildflowers.jpg')}
    .proof .site-footer {padding-block: .8rem .2rem}
    .proof .tabs,.proof .choice .back,.proof article:target .expand {display:none}
    .samples:has(article:target) {display:block;max-width:none;padding:0}
    .samples:has(article:target) article:not(:target) {display:none}
    .proof article:target .choice .back {display:inline-flex}
    .proof article:target .strip {height:clamp(5rem,19svh,13rem)}
    .proof article:target .tabs {display:flex;flex-wrap:wrap;justify-content:center;gap:.9rem;padding:.7rem;background:var(--flax);font-size:clamp(.875rem,1.16vw,1rem);color:var(--deep-teal)}
    .proof .footer-name {font-variant:normal}
    @media(max-width:70rem){
      .proof .samples {grid-template-columns:1fr;padding-inline:0}
      .proof .samples:not(:has(:target)) {max-width:42rem}
      .proof article:target .tabs {display:none}
    }
    @media(max-width:35rem){
      .proof .wordmark-name {font-size:min(5.1vw,1.6rem);letter-spacing:.14em;padding-left:.14em}
      .proof .choice {font-size:.94rem;padding-inline:.65rem}
    }
    `}</style>
    <h1 id="all">Living from Wholeness</h1>
    <p className="hint">Compare the name above and below the photograph. Choose Full width for a closer look.</p>
    <div className="samples">
      {faces.map((face,i)=><article id={face.id} key={face.id}>
        <div className="choice"><span><b>{String.fromCharCode(65+i)}</b>{face.label}{i===0?" · Current":""}</span>
          <a href={"#"+face.id} className="expand">Full width</a><a href="#all" className="back">Compare all four</a>
        </div>
        <style>{`#${face.id} .wordmark-name, #${face.id} .footer-name { font-family:${face.font}; font-weight:${face.weight}; }`}</style>
        <div className="site-header gutter"><div className="wordmark">
          <span className="wordmark-name">{site.name}</span>
          <span className="wordmark-role">{site.role}</span>
        </div></div>
        <div className="tabs">{nav.map(n=><span key={n.href}>{n.label}</span>)}</div>
        <div className="strip" aria-hidden="true" />
        <Footer />
      </article>)}
    </div>
  </div>;
}
