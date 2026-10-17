import type { ReactNode } from "react";
import { FacadeBars } from "@/components/motion/FacadeBars";
import { Breadcrumbs, type Crumb } from "@/components/ui/Breadcrumbs";

type PageHeaderProps = {
  title: string | string[];
  lead?: string;
  breadcrumbs?: { label: string; items: Crumb[] };
  children?: ReactNode;
};

/**
 * Dark opening of every inner page: facade strips, the title rising line by
 * line (CSS, no flash before hydration), optional lead and actions.
 */
export function PageHeader({ title, lead, breadcrumbs, children }: PageHeaderProps) {
  const lines = Array.isArray(title) ? title : [title];
  return (
    <header className="relative overflow-hidden bg-night pb-16 pt-36 sm:pt-40 lg:pb-24 lg:pt-48">
      <FacadeBars trigger="load" count={9} className="absolute inset-x-[6%] top-24 h-20 opacity-50 lg:top-28 lg:h-24" />
      <div className="relative mx-auto max-w-7xl px-5 sm:px-10">
        {breadcrumbs ? <Breadcrumbs label={breadcrumbs.label} items={breadcrumbs.items} /> : null}
        <h1 className="text-display-xl mt-6 text-ivory">
          {lines.map((line, index) => (
            <span key={index} className="hero-line" style={{ ["--line-index" as string]: index }}>
              <span>{line}</span>
            </span>
          ))}
        </h1>
        {lead ? <p className="hero-fade mt-6 max-w-[52ch] text-lg leading-relaxed text-stone">{lead}</p> : null}
        {children ? <div className="hero-fade mt-10">{children}</div> : null}
      </div>
    </header>
  );
}
