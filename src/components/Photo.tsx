import Image from "./SiteImage";
import sizes from "@/lib/image-sizes.json";

export const dims = sizes as unknown as Record<string, [number, number]>;
export const isPortrait = (src: string) => { const d = dims[src]; return d ? d[1] > d[0] : false; };

export function Photo({ src, alt, sizesAttr, priority, className }: {
  src: string; alt: string; sizesAttr?: string; priority?: boolean; className?: string;
}) {
  const [w, h] = dims[src] ?? [1400, 1050];
  return (
    <Image
      src={`/images/${src}`}
      alt={alt}
      width={w}
      height={h}
      sizes={sizesAttr ?? "(max-width: 700px) 100vw, 640px"}
      loading={priority ? undefined : "eager"}
      fetchPriority={priority ? "high" : "low"}
      priority={priority}
      className={className}
    />
  );
}

export function FillPhoto({ src, alt, priority }: { src: string; alt: string; priority?: boolean }) {
  return <Image src={`/images/${src}`} alt={alt} fill sizes="100vw" priority={priority} />;
}
