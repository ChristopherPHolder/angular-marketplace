/**
 * The address of a page in a market: `marketUrl('homes', 'search?type=house')` is
 * `/homes/search?type=house`. The path can come from the configuration, and can
 * never lead out of the market or to another site.
 */
export function marketUrl(market: string, path = ''): string {
  const [, page, rest] = /^([^?#]*)(.*)$/s.exec(path) ?? ['', '', ''];
  const segments = page
    .split(/[/\\]+/)
    .filter((segment) => !/^\.{0,2}$/.test(segment));
  return `/${[market, ...segments].join('/')}${rest}`;
}
