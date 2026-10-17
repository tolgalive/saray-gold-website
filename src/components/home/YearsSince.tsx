"use client";

import { useSyncExternalStore } from "react";
import { yearsInBusiness } from "@/content/data/business";
import { format } from "@/lib/format";

const noSubscription = () => () => {};

/**
 * "36 years" — the build-time value is used for the server HTML and replaced
 * by the browser's current year after hydration, so the number stays right
 * even if the static site is not rebuilt every year.
 */
export function YearsSince({ template, initialYears }: { template: string; initialYears: number }) {
  const years = useSyncExternalStore(noSubscription, yearsInBusiness, () => initialYears);
  return <>{format(template, { years })}</>;
}
