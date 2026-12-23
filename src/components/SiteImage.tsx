"use client";

import Image, { type ImageProps } from "next/image";
import { useState } from "react";

export default function SiteImage({ src, alt, ...props }: ImageProps & { src: string }) {
  const [failedSrc, setFailedSrc] = useState<string | null>(null);
  const useOriginal = failedSrc === src;
  return (
    <Image
      {...props}
      src={src}
      alt={alt}
      unoptimized={useOriginal}
      onError={useOriginal ? undefined : () => setFailedSrc(src)}
    />
  );
}
