import type {
  MarketConfiguration,
  Redirect,
} from '@marketplace/core/configuration/util';

/** What came with the markets that were copied from another site, by their name. */
export type CopiedAddresses = ReadonlyMap<string, readonly Redirect[]>;

const plain = (path: string) => path.replace(/^\/+|\/+$/g, '');
/** For a header, which takes no `ñ`. What is written as `%C3%B1` stays so. */
const encoded = (path: string) => path.replace(/[^!-~]+/g, encodeURI);

/** Knows where something is that people still look for at its old address. */
export class OldAddresses {
  private readonly known = new WeakMap<
    MarketConfiguration,
    ReadonlyMap<string, string>
  >();

  constructor(private readonly copied: CopiedAddresses = new Map()) {}

  /**
   * The address it has now, or nothing when it never moved. Without a market in
   * front, it belongs to the one with this domain, or the only one there is.
   * @param all what is open now: the studio can add to it, and change each of them
   */
  find(
    all: readonly MarketConfiguration[],
    url: string,
    host = '',
  ): string | undefined {
    const { pathname, search } = new URL(url, 'http://localhost');
    const path = readable(plain(pathname));
    if (!path) return undefined;
    const [first, ...rest] = path.split('/');
    const named = all.find(({ market }) => market === first);
    const market = named ?? ownerOf(host, all);
    if (!market) return undefined;
    const to = this.of(market).get(named ? rest.join('/') : path);
    if (to === undefined) return undefined;
    const found = `/${market.market}/${to}`;
    return to.includes('?') ? found : found + search;
  }

  private of(market: MarketConfiguration): ReadonlyMap<string, string> {
    let moved = this.known.get(market);
    if (!moved) {
      const copied = this.copied.get(market.market) ?? [];
      // What somebody wrote down themselves wins.
      const all = [...copied, ...(market.addresses?.redirects ?? [])];
      moved = new Map(
        all.map(({ from, to }) => [plain(from), encoded(plain(to))]),
      );
      this.known.set(market, moved);
    }
    return moved;
  }
}

function ownerOf(
  host: string,
  all: readonly MarketConfiguration[],
): MarketConfiguration | undefined {
  const [name] = host.split(':');
  return (
    all.find(({ addresses }) =>
      addresses?.domains?.some((domain) => domain.host === name),
    ) ?? (all.length === 1 ? all[0] : undefined)
  );
}

/** Anybody can write an address that can't be read. */
function readable(path: string): string {
  try {
    return decodeURI(path);
  } catch {
    return '';
  }
}
