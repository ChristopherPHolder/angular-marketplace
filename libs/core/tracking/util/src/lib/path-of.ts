/** The part of an address that is safe to keep: no search terms, emails or tokens. */
export function pathOf(url: string): string {
  return url.split(/[?#]/, 1)[0] || '/';
}
