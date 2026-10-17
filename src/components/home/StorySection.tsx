import Image from "next/image";
import { RevealHeading } from "@/components/motion/RevealHeading";
import { YearsSince } from "@/components/home/YearsSince";
import { business, yearsInBusiness } from "@/content/data/business";
import { getImage } from "@/lib/images";

type StorySectionProps = {
  labels: { years: string; title: string; body: string; imageAlt: string };
  headingLevel?: "h2" | "h3";
};

/** "1990": the only confirmed piece of history, on an ivory surface next to the real sign. */
export function StorySection({ labels, headingLevel = "h2" }: StorySectionProps) {
  const image = getImage("V-06");
  const digits = String(business.foundedYear).split("");

  return (
    <section aria-labelledby="story-title" className="surface-light relative overflow-hidden bg-ivory text-night">
      <div className="mx-auto grid max-w-7xl gap-14 px-5 py-24 sm:px-10 lg:grid-cols-[1fr_1fr] lg:items-center lg:gap-20 lg:py-40">
        <div>
          <p
            data-reveal="digits"
            aria-hidden="true"
            className="font-display text-[clamp(6rem,4rem+12vw,13rem)] font-medium leading-[0.85] tracking-tight text-gold-deep"
          >
            {digits.map((digit, index) => (
              <span key={index} className="digit">
                <span style={{ ["--i" as string]: index }}>{digit}</span>
              </span>
            ))}
          </p>
          <div className="mt-6 flex items-center gap-4">
            <span data-reveal="line" aria-hidden="true" className="block h-px w-24 text-gold-deep" />
            <p className="text-sm font-medium tracking-wide text-gold-deep">
              <YearsSince template={labels.years} initialYears={yearsInBusiness()} />
            </p>
          </div>
          <RevealHeading as={headingLevel} id="story-title" className="mt-10 text-display-l">
            {labels.title}
          </RevealHeading>
          <p data-reveal="fade" className="mt-6 max-w-[52ch] text-lg leading-relaxed text-umber">
            {labels.body}
          </p>
        </div>

        <figure data-reveal="curtain" className="sheen sheen-on-view relative aspect-[703/491] overflow-hidden rounded-[2px] bg-night">
          <Image
            src={image.src}
            alt={labels.imageAlt}
            fill
            sizes="(min-width: 1024px) 40vw, 100vw"
            placeholder="blur"
            blurDataURL={image.blurDataURL}
            className="object-cover"
          />
        </figure>
      </div>
    </section>
  );
}
