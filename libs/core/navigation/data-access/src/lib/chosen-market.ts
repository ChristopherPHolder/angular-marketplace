import {
  DOCUMENT,
  LocationStrategy,
  PathLocationStrategy,
} from '@angular/common';
import {
  EnvironmentProviders,
  Injectable,
  InjectionToken,
  REQUEST_CONTEXT,
  inject,
  makeEnvironmentProviders,
  provideEnvironmentInitializer,
} from '@angular/core';

/** What the server says about a page it draws. */
export interface ChosenMarketContext {
  /** The market the visitor chose for this site, with a cookie or a header. */
  readonly market?: string;
}

/** On `<html>`, so the browser knows what the server knew. */
const ATTRIBUTE = 'data-market';

/**
 * The one market this site shows, where a cookie or a header says which and
 * the address doesn't: `/saved` instead of `/boats/saved`. Nothing where
 * every market has its address.
 */
export const CHOSEN_MARKET = new InjectionToken<string | undefined>(
  'CHOSEN_MARKET',
  {
    providedIn: 'root',
    factory: () => {
      const context = inject(REQUEST_CONTEXT) as ChosenMarketContext | null;
      const html = inject(DOCUMENT).documentElement;
      return context?.market ?? html.getAttribute(ATTRIBUTE) ?? undefined;
    },
  },
);

const isIn = (market: string, url: string) =>
  url.startsWith(`/${market}`) &&
  /^([/?#]|$)/.test(url.slice(market.length + 1));

/** The address the router knows a page by, from the one the visitor sees. */
export const insideMarket = (market: string | undefined, seen: string) =>
  !market || isIn(market, seen)
    ? seen
    : `/${market}${/^\/(\?|$)/.test(seen) ? seen.slice(1) : seen}`;

/**
 * The router knows every page below its market. With a chosen market, the
 * address the visitor sees leaves that part out, and this puts it back.
 */
@Injectable()
export class MarketLocationStrategy extends PathLocationStrategy {
  private readonly market = inject(CHOSEN_MARKET);

  override path(includeHash?: boolean): string {
    return insideMarket(this.market, super.path(includeHash));
  }

  override prepareExternalUrl(internal: string): string {
    const { market } = this;
    if (!market || !isIn(market, internal)) {
      return super.prepareExternalUrl(internal);
    }
    const rest = internal.slice(market.length + 1);
    return super.prepareExternalUrl(rest.startsWith('/') ? rest : `/${rest}`);
  }
}

/** Addresses without the market, where the visitor chose one for the site. */
export function provideChosenMarket(): EnvironmentProviders {
  return makeEnvironmentProviders([
    { provide: LocationStrategy, useClass: MarketLocationStrategy },
    provideEnvironmentInitializer(() => {
      const market = inject(CHOSEN_MARKET);
      // The server writes it down for the browser.
      if (market) {
        inject(DOCUMENT).documentElement.setAttribute(ATTRIBUTE, market);
      }
    }),
  ]);
}
