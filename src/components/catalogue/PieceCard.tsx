import Image from "next/image";
import Link from "next/link";
import type { SiteImage } from "@/lib/images";

type PieceCardProps = {
  href: string;
  image: SiteImage;
  /** Optional piece name; without it the card shows only the code. */
  name?: string;
  /** Collection name, used for the image description when there is no piece name. */
  categoryName: string;
  code: string;
  codeLabel: string;
  sizes?: string;
  revealDelay?: number;
};

/**
 * One piece on its velvet surface. The photo keeps its real proportions
 * (masonry layout) so nothing is cropped away.
 */
export function PieceCard({ href, image, name, categoryName, code, codeLabel, sizes, revealDelay = 0 }: PieceCardProps) {
  const codeText = (
    <span className="whitespace-nowrap text-xs tabular-nums text-gold">
      <span className="text-stone">{codeLabel}</span> {code}
    </span>
  );

  return (
    <Link
      href={href}
      data-reveal="fade"
      style={{ ["--reveal-delay" as string]: `${revealDelay}s` }}
      className="group mb-4 block break-inside-avoid sm:mb-6"
    >
      <span className="sheen relative block overflow-hidden rounded-[2px] border border-smoke bg-ink transition-colors duration-500 group-hover:border-gold/50">
        <Image
          src={image.src}
          alt={name ?? `${categoryName} — ${codeLabel} ${code}`}
          width={image.width}
          height={image.height}
          sizes={sizes ?? "(min-width: 1024px) 30vw, (min-width: 640px) 45vw, 50vw"}
          placeholder="blur"
          blurDataURL={image.blurDataURL}
          className="h-auto w-full transition-transform duration-700 ease-glide group-hover:scale-[1.03]"
        />
      </span>
      {name ? (
        <span className="mt-3 flex items-start justify-between gap-3">
          <span className="text-[0.95rem] leading-snug text-ivory/90 transition-colors duration-300 group-hover:text-ivory">
            {name}
          </span>
          <span className="shrink-0">{codeText}</span>
        </span>
      ) : (
        <span className="mt-3 block">{codeText}</span>
      )}
    </Link>
  );
}
