import { Logo } from "@/components/brand/Logo";
import { FacadeBars } from "@/components/motion/FacadeBars";
import { getDictionary } from "@/lib/i18n";
import { routes } from "@/lib/routes";

/**
 * Shown for an unknown language (e.g. /fr) or an unknown page. The locale may
 * itself be invalid here, so the message is shown in both languages.
 */
export default function NotFound() {
  const tr = getDictionary("tr").notFound;
  const en = getDictionary("en").notFound;

  return (
    <section className="relative flex min-h-[80dvh] items-center justify-center overflow-hidden bg-night px-5 pb-24 pt-36 text-center">
      <FacadeBars trigger="load" count={9} className="absolute inset-x-[10%] top-24 h-24 opacity-50" />
      <div className="relative max-w-xl">
        <Logo variant="mark" title="" className="mx-auto w-16 text-gold/60" />
        <h1 className="mt-8 text-display-m text-ivory">{tr.title}</h1>
        <p className="mt-3 text-stone">{tr.body}</p>
        <div aria-hidden="true" className="mx-auto my-8 h-px w-16 bg-smoke" />
        <p lang="en" className="text-display-m text-ivory">
          {en.title}
        </p>
        <p lang="en" className="mt-3 text-stone">
          {en.body}
        </p>
        {/* Plain <a>: these may switch language (= root layout), see LanguageToggle.tsx. */}
        <div className="mt-10 flex flex-wrap justify-center gap-3">
          <a href={routes.home("tr")} className="inline-flex min-h-12 items-center rounded-full bg-gold px-6 font-medium text-night hover:bg-gold-light">
            {tr.backHome}
          </a>
          <a
            href={routes.home("en")}
            lang="en"
            className="inline-flex min-h-12 items-center rounded-full border border-gold/60 px-6 text-ivory hover:border-gold"
          >
            {en.backHome}
          </a>
        </div>
      </div>
    </section>
  );
}
