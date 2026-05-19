"use client";

import Image from "next/image";
import { useState } from "react";

type MediaImageProps = {
  localSrc: string;
  fallbackSrc: string;
  alt: string;
  fill?: boolean;
  className?: string;
  sizes?: string;
  priority?: boolean;
};

export function MediaImage({
  localSrc,
  fallbackSrc,
  alt,
  fill,
  className,
  sizes,
  priority,
}: MediaImageProps) {
  const [src, setSrc] = useState(localSrc);

  return (
    <Image
      src={src}
      alt={alt}
      fill={fill}
      priority={priority}
      sizes={sizes}
      className={className}
      onError={() => setSrc(fallbackSrc)}
    />
  );
}
