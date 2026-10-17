import { business } from "@/content/data/business";

type HoursTableProps = {
  labels: { weekdays: string; sunday: string; closed: string };
  className?: string;
};

/** Mon–Sat share the same hours, so they are shown as one row. */
export function HoursTable({ labels, className = "" }: HoursTableProps) {
  const weekday = business.hours.find((entry) => entry.day === "monday");
  return (
    <dl className={`grid grid-cols-[1fr_auto] gap-x-6 gap-y-2 ${className}`}>
      <dt className="whitespace-nowrap">{labels.weekdays}</dt>
      <dd className="whitespace-nowrap tabular-nums">
        {weekday?.open}–{weekday?.close}
      </dd>
      <dt>{labels.sunday}</dt>
      <dd>{labels.closed}</dd>
    </dl>
  );
}
