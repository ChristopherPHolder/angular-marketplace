/** Widths in percent for every pane. Together they are always 100, and none is too small. */
export function startSizes(
  count: number,
  wanted: readonly number[],
  smallest: number,
): readonly number[] {
  const least = Math.min(smallest, 100 / count);
  const given = wanted.slice(0, count);
  const left = 100 - given.reduce((sum, size) => sum + size, 0);
  const share = Math.max(least, left / Math.max(1, count - given.length));
  const sizes = Array.from({ length: count }, (_, i) =>
    Math.max(least, given[i] ?? share),
  );
  // Whatever is above the smallest is scaled, so the total fits.
  const spare = sizes.reduce((sum, size) => sum + size - least, 0);
  const room = 100 - least * count;
  return sizes.map((size) =>
    spare ? least + ((size - least) / spare) * room : 100 / count,
  );
}

/** Moves the line after a pane. Only the two panes beside it change. */
export function moveLine(
  sizes: readonly number[],
  line: number,
  by: number,
  smallest: number,
): readonly number[] {
  const together = sizes[line] + sizes[line + 1];
  const least = Math.min(smallest, together / 2);
  const before = Math.min(together - least, Math.max(least, sizes[line] + by));
  return sizes.with(line, before).with(line + 1, together - before);
}
