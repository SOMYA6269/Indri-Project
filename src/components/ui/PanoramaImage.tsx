import Image from "next/image";

type PanoramaImageProps = {
  src: string;
  alt: string;
  priority?: boolean;
  className?: string;
};

/** Full-width panoramic image — never crops left/right composition. */
export function PanoramaImage({
  src,
  alt,
  priority,
  className = "",
}: PanoramaImageProps) {
  return (
    <div className={`w-full overflow-hidden bg-ink ${className}`}>
      <Image
        src={src}
        alt={alt}
        width={2400}
        height={900}
        priority={priority}
        className="mx-auto block h-auto w-full max-h-[min(85vh,720px)] object-contain object-center"
        sizes="100vw"
      />
    </div>
  );
}
