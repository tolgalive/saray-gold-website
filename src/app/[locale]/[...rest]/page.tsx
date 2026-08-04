import { notFound } from "next/navigation";

/**
 * Catches any path under a valid locale that doesn't match a real page
 * (e.g. /tr/typo), so it renders our branded not-found.tsx instead of
 * Next's generic default 404.
 */
export default function CatchAll() {
  notFound();
}
