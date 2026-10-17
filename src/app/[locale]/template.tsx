import type { ReactNode } from "react";

/** Re-mounts on every navigation inside a language: soft page-enter transition (globals.css). */
export default function Template({ children }: { children: ReactNode }) {
  return <div className="page-enter">{children}</div>;
}
