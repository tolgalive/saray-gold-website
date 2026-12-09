"use client";

import { useCallback, useRef, useState, type KeyboardEvent } from "react";
import Image from "next/image";
import * as Dialog from "@radix-ui/react-dialog";
import { CaretLeft, CaretRight, WhatsappLogo, X } from "@phosphor-icons/react";
import { format } from "@/lib/format";
import type { SiteImage } from "@/lib/images";

export type GalleryEntry = {
  id: string;
  image: SiteImage;
  alt: string;
  whatsappUrl: string;
};

type GalleryViewProps = {
  items: GalleryEntry[];
  labels: {
    open: string;
    close: string;
    previous: string;
    next: string;
    askPhoto: string;
    position: string;
    newTab: string;
  };
};

/** Masonry of the shop's own photos + a keyboard-friendly lightbox (Radix Dialog). */
export function GalleryView({ items, labels }: GalleryViewProps) {
  const [index, setIndex] = useState<number | null>(null);
  const triggers = useRef<(HTMLButtonElement | null)[]>([]);
  const lastIndex = useRef(0);
  const open = index !== null;
  const current = index !== null ? items[index] : undefined;

  const show = useCallback((next: number) => {
    lastIndex.current = next;
    setIndex(next);
  }, []);

  const step = useCallback(
    (delta: number) => {
      if (index === null) return;
      show((index + delta + items.length) % items.length);
    },
    [index, items.length, show]
  );

  function onKeyDown(event: KeyboardEvent<HTMLDivElement>) {
    if (event.key === "ArrowRight") {
      event.preventDefault();
      step(1);
    } else if (event.key === "ArrowLeft") {
      event.preventDefault();
      step(-1);
    }
  }

  return (
    <>
      <ul className="columns-1 gap-4 sm:columns-2 sm:gap-6 lg:columns-3">
        {items.map((item, itemIndex) => (
          <li
            key={item.id}
            data-reveal="fade"
            style={{ ["--reveal-delay" as string]: `${(itemIndex % 3) * 0.08}s` }}
            className="mb-4 break-inside-avoid sm:mb-6"
          >
            <button
              ref={(element) => {
                triggers.current[itemIndex] = element;
              }}
              type="button"
              onClick={() => show(itemIndex)}
              aria-label={format(labels.open, { id: item.id })}
              className="group sheen relative block w-full overflow-hidden rounded-[2px] border border-smoke bg-ink text-left transition-colors duration-500 hover:border-gold/50"
            >
              <Image
                src={item.image.src}
                alt={item.alt}
                width={item.image.width}
                height={item.image.height}
                sizes="(min-width: 1024px) 30vw, (min-width: 640px) 45vw, 100vw"
                placeholder="blur"
                blurDataURL={item.image.blurDataURL}
                className="h-auto w-full transition-transform duration-700 ease-glide group-hover:scale-[1.03]"
              />
              <span className="absolute bottom-3 right-3 rounded-full bg-night/80 px-3 py-1 text-xs tabular-nums text-gold">
                {item.id}
              </span>
            </button>
          </li>
        ))}
      </ul>

      <Dialog.Root open={open} onOpenChange={(value) => !value && setIndex(null)}>
        <Dialog.Portal>
          <Dialog.Overlay className="lightbox-overlay fixed inset-0 z-[60] bg-night/95" />
          <Dialog.Content
            aria-describedby={undefined}
            onKeyDown={onKeyDown}
            onCloseAutoFocus={(event) => {
              // Return focus to the photo that was last shown (the dialog is opened without a Radix Trigger).
              event.preventDefault();
              triggers.current[lastIndex.current]?.focus();
            }}
            className="lightbox-content fixed inset-0 z-[61] flex flex-col px-4 pb-6 pt-4 sm:px-8"
          >
            {current ? (
              <>
                <div className="flex items-center justify-between gap-4">
                  <Dialog.Title className="text-sm tabular-nums text-stone">
                    <span className="text-gold">{current.id}</span>
                    <span className="mx-3 text-smoke" aria-hidden="true">
                      |
                    </span>
                    {format(labels.position, { current: (index ?? 0) + 1, total: items.length })}
                  </Dialog.Title>
                  <Dialog.Close
                    aria-label={labels.close}
                    className="flex size-11 items-center justify-center rounded-full border border-smoke text-ivory transition-colors hover:border-gold hover:text-gold"
                  >
                    <X aria-hidden="true" size={20} weight="light" />
                  </Dialog.Close>
                </div>

                <div className="relative mt-4 flex min-h-0 flex-1 items-center justify-center">
                  <Image
                    key={current.id}
                    src={current.image.src}
                    alt={current.alt}
                    width={current.image.width}
                    height={current.image.height}
                    sizes="100vw"
                    placeholder="blur"
                    blurDataURL={current.image.blurDataURL}
                    className="lightbox-content h-auto max-h-full w-auto max-w-full object-contain"
                  />
                  <button
                    type="button"
                    onClick={() => step(-1)}
                    aria-label={labels.previous}
                    className="absolute left-0 top-1/2 flex size-12 -translate-y-1/2 items-center justify-center rounded-full border border-smoke bg-night/80 text-ivory transition-colors hover:border-gold hover:text-gold"
                  >
                    <CaretLeft aria-hidden="true" size={22} weight="light" />
                  </button>
                  <button
                    type="button"
                    onClick={() => step(1)}
                    aria-label={labels.next}
                    className="absolute right-0 top-1/2 flex size-12 -translate-y-1/2 items-center justify-center rounded-full border border-smoke bg-night/80 text-ivory transition-colors hover:border-gold hover:text-gold"
                  >
                    <CaretRight aria-hidden="true" size={22} weight="light" />
                  </button>
                </div>

                {/* No visible caption — the photo code is shown in the title; the description stays as alt text. */}
                <div className="mt-4 flex flex-col items-center gap-3 text-center">
                  <a
                    href={current.whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-12 items-center gap-2 rounded-full bg-gold px-6 font-medium text-night transition-colors hover:bg-gold-light"
                  >
                    <WhatsappLogo aria-hidden="true" size={20} weight="light" />
                    {labels.askPhoto}
                    <span className="sr-only">{labels.newTab}</span>
                  </a>
                </div>
              </>
            ) : null}
          </Dialog.Content>
        </Dialog.Portal>
      </Dialog.Root>
    </>
  );
}
