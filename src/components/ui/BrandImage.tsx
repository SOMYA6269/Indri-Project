"use client";

import Image from "next/image";
import clsx from "clsx";
import { ASSETS, type AssetKey } from "@/lib/assets";

type BrandImageProps = {
  asset: AssetKey;
  alt: string;
  fill?: boolean;
  width?: number;
  height?: number;
  quality?: number;
  className?: string;
  sizes?: string;
  priority?: boolean;
  /** contain prevents cropping product bottles on mobile */
  fit?: "cover" | "contain";
  position?: string;
};

export function BrandImage({
  asset,
  alt,
  fill,
  width,
  height,
  quality = 100,
  className,
  sizes,
  priority,
  fit = "cover",
  position = "center",
}: BrandImageProps) {
  return (
    <Image
      src={ASSETS[asset]}
      alt={alt}
      fill={fill}
      width={width}
      height={height}
      quality={quality}
      priority={priority}
      sizes={sizes}
      className={clsx(
        fit === "contain" ? "object-contain" : "object-cover",
        className
      )}
      style={fill ? { objectPosition: position } : undefined}
    />
  );
}
