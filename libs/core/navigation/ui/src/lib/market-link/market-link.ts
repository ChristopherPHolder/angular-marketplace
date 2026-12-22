import { Directive, effect, inject, input } from '@angular/core';
import { Params, Router, RouterLink } from '@angular/router';
import { MarketStore } from '@marketplace/core/configuration/util';
import { marketUrl } from '@marketplace/core/navigation/util';

/**
 * A link that stays in the market somebody is in. A real `routerLink`, so
 * `routerLinkActive` and opening in a new tab work:
 *
 * ```html
 * <a coreMarketLink="search">Search</a>
 * <a [coreMarketLink]="'listing/' + id" [marketLinkParams]="{ from: 'home' }">…</a>
 * ```
 */
@Directive({
  selector: 'a[coreMarketLink]',
  hostDirectives: [
    {
      directive: RouterLink,
      inputs: ['replaceUrl', 'state', 'target', 'scroll'],
    },
  ],
})
export class MarketLink {
  /** Within the market. Empty is its start page. */
  readonly coreMarketLink = input.required<string>();
  /** Added to the query the path already has. */
  readonly marketLinkParams = input<Params>({});

  constructor() {
    const router = inject(Router);
    const link = inject(RouterLink, { self: true });
    const store = inject(MarketStore);
    effect(() => {
      const { market } = store.configuration();
      const url = router.parseUrl(marketUrl(market, this.coreMarketLink()));
      url.queryParams = { ...url.queryParams, ...this.marketLinkParams() };
      link.routerLink = url;
    });
  }
}
