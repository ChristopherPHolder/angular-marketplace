import type {
  MarketConfiguration,
  Redirect,
} from '@marketplace/core/configuration/util';

export interface OldAddressesOptions {
  /** What is open now. The studio can add to it, and change each of them. */
  readonly configurations: () => readonly MarketConfiguration[];
  /** What came with a market that was copied from another site. */
  readonly copied?: (market: string) => readonly Redirect[];
}

const plain = (path: string) => path.replace(/^\/+|\/+$/g, '');

/** Knows where something is that people still look for at its old address. */
export class OldAddresses {
  private readonly known = new WeakMap<
    MarketConfiguration,
    ReadonlyMap<string, string>
  >();

  constructor(private readonly options: OldAddressesOptions) {}

  /**
   * The address it has now, or nothing when it never moved. Without a market in
   * front, it belongs to the one with this domain, or the only one there is.
   */
  find(url: string, host = ''): string | undefined {
    const { pathname, search } = new URL(url, 'http://localhost');
    const path = readable(plain(pathname));
    if (!path) return undefined;
    const all = this.options.configurations();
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
      const copied = this.options.copied?.(market.market) ?? [];
      // What somebody wrote down themselves wins.
      const all = [...copied, ...(market.addresses?.redirects ?? [])];
      moved = new Map(all.map(({ from, to }) => [plain(from), plain(to)]));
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
