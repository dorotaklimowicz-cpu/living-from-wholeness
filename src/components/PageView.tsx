import { loadPage } from "@/lib/content";
import Blocks from "./Blocks";
import { FillPhoto } from "./Photo";

export default function PageView({ slug }: { slug: string }) {
  const { meta, blocks } = loadPage(slug);
  return (
    <>
      {meta.hero && (
        <div className="hero-band">
          <FillPhoto src={meta.hero} alt={meta.heroCaption ?? ""} priority />
        </div>
      )}
      <div className="page-title gutter">
        {meta.eyebrow && <p className="eyebrow">{meta.eyebrow}</p>}
        <h1>{meta.title}</h1>
        {meta.subtitle && <p className="subtitle">{meta.subtitle}</p>}
        {meta.heroCaption && <p className="hero-caption">{meta.heroCaption}</p>}
        <div className="ornament" aria-hidden="true"><span /></div>
      </div>
      <Blocks blocks={blocks} />
    </>
  );
}

export function pageMetadata(slug: string) {
  const { meta } = loadPage(slug);
  return { title: meta.eyebrow && meta.eyebrow !== meta.title ? `${meta.title}` : meta.title, description: meta.description };
}
