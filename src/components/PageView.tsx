import { loadPage } from "@/lib/content";
import { site } from "@/lib/site";
import Blocks from "./Blocks";
import { FillPhoto } from "./Photo";

export default function PageView({ slug }: { slug: string }) {
  const { meta, blocks } = loadPage(slug);
  return (
    <>
      {meta.hero && (
        <figure>
          <div className="hero-band">
            <FillPhoto src={meta.hero} alt="" priority />
          </div>
          {meta.heroCaption && <figcaption className="hero-caption gutter">{meta.heroCaption}</figcaption>}
        </figure>
      )}
      <div className="page-title gutter" data-page={slug}>
        {meta.eyebrow && <p className="eyebrow">{meta.eyebrow}</p>}
        <h1>{meta.title}</h1>
        {meta.subtitle && <p className="subtitle">{meta.subtitle}</p>}
        <div className="ornament" aria-hidden="true"><span /></div>
      </div>
      <Blocks blocks={blocks} />
    </>
  );
}

export function pageMetadata(slug: string) {
  const { meta } = loadPage(slug);
  const titles: Record<string, string> = {
    about: "Dorota Klimowicz — Integrative Life & Spiritual Guide",
    practice: "Life Transitions & Spiritual Guidance",
    "working-together": "Individual Life Guidance — Online & In Person",
    leadership: "Guidance for Entrepreneurs & Business Leaders",
    "the-art-of-living": "Intimate Retreats for Women in Muskoka, Ontario",
  };
  return {
    title: titles[slug] ?? meta.title,
    description: meta.description,
    alternates: { canonical: `${site.url}/${slug === "practice" ? "the-practice" : slug}` },
  };
}
