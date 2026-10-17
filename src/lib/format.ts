/** Fills "{name}" placeholders in dictionary strings. */
export function format(template: string, values: Record<string, string | number>): string {
  return template.replace(/\{(\w+)\}/g, (match, key: string) =>
    key in values ? String(values[key]) : match
  );
}

/** "{count} piece(s)" with the dictionary's one/other forms. */
export function pieceCount(count: number, one: string, other: string): string {
  return format(count === 1 ? one : other, { count });
}
