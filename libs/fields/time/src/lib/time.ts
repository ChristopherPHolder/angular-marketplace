/** On the clock of the place itself, such as `14:30`. Seconds are left out. */
export function readTime(value: unknown): string | undefined {
  const time = textIn(value)?.replace(/^(\d\d:\d\d):\d\d$/, '$1') ?? '';
  return /^([01]\d|2[0-3]):[0-5]\d$/.test(time) ? time : undefined;
}

function textIn(value: unknown): string | undefined {
  return typeof value === 'string' ? value.trim() || undefined : undefined;
}
