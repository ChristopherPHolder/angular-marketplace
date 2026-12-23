import { Directive, computed, effect, inject, input } from '@angular/core';
import { Params, Router, RouterLink } from '@angular/router';
import { MarketStore } from '@marketplace/core/configuration/util';
import { marketUrl } from '@marketplace/core/navigation/util';
import { safeWebsite } from '@marketplace/toolkit/urls';

/**
 * A link that stays in the market somebody is in. A real `routerLink`, so
 * `routerLinkActive` and opening in a new tab work:
 *
 * ```html
 * <a coreMarketLink="search">Search</a>
 * <a [coreMarketLink]="'listing/' + id" [marketLinkParams]="{ from: 'home' }">…</a>
 * ```
 *
 * Whoever sets up a market can also write the address of another site. That
 * opens in a new tab. Anything but http and https is a page of the market.
 */
@Directive({
  selector: 'a[coreMarketLink]',
  hostDirectives: [
    {
      directive: RouterLink,
      inputs: ['replaceUrl', 'state', 'target', 'scroll'],
    },
  ],
  // RouterLink sets the first two itself, but it has nothing for another site.
  host: {
    '[attr.href]': 'website() ?? link.href',
    '[attr.target]': "website() ? '_blank' : link.target",
    '[attr.rel]': "website() ? 'noopener' : null",
  },
})
export class MarketLink {
  /** Within the market, or another site. Empty is the start page of the market. */
  readonly coreMarketLink = input.required<string>();
  /** Added to the query the path already has. What is `undefined` is left out. */
  readonly marketLinkParams = input<Params>({});

  protected readonly link = inject(RouterLink, { self: true });
  protected readonly website = computed(() => {
    const address = this.coreMarketLink();
    return /^https?:/i.test(address) ? safeWebsite(address) : undefined;
  });

  constructor() {
    const router = inject(Router);
    const store = inject(MarketStore);
    effect(() => {
      if (this.website()) {
        this.link.routerLink = null;
        return;
      }
      const { market } = store.configuration();
      const url = router.parseUrl(marketUrl(market, this.coreMarketLink()));
      const added = Object.entries(this.marketLinkParams()).filter(
        ([, value]) => value !== undefined,
      );
      url.queryParams = { ...url.queryParams, ...Object.fromEntries(added) };
      this.link.routerLink = url;
    });
  }
}
