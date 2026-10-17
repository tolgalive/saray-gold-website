import Link from "next/link";

export type Crumb = { label: string; href?: string };

export function Breadcrumbs({ label, items }: { label: string; items: Crumb[] }) {
  return (
    <nav aria-label={label}>
      <ol className="flex flex-wrap items-center gap-x-2 text-sm text-stone">
        {items.map((item, index) => (
          <li key={`${item.label}-${index}`} className="flex items-center gap-2">
            {index > 0 ? <span aria-hidden="true" className="size-1 rotate-45 bg-gold/60" /> : null}
            {item.href ? (
              <Link href={item.href} className="flex min-h-11 items-center transition-colors duration-300 hover:text-ivory">
                {item.label}
              </Link>
            ) : (
              <span aria-current="page" className="flex min-h-11 items-center text-ivory/90">
                {item.label}
              </span>
            )}
          </li>
        ))}
      </ol>
    </nav>
  );
}
