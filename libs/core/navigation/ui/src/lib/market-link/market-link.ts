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
 * Where it is worth it, the page behind it is prepared once the link can be
 * seen, as far as the market wants that (`rendering.ahead`):
 *
 * ```html
 * <a [coreMarketLink]="path" #to="coreMarketLink" [speculativeLink]="to.ahead()">
 * ```
 *
 * Whoever sets up a market can also write the address of another site. That
 * opens in a new tab. Anything but http and https is a page of the market.
 */
@Directive({
  selector: 'a[coreMarketLink]',
  exportAs: 'coreMarketLink',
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

  private readonly router = inject(Router);
  private readonly store = inject(MarketStore);
  private readonly url = computed(() => {
    if (this.website()) return null;
    const { market } = this.store.configuration();
    const url = this.router.parseUrl(marketUrl(market, this.coreMarketLink()));
    const added = Object.entries(this.marketLinkParams()).filter(
      ([, value]) => value !== undefined,
    );
    url.queryParams = { ...url.queryParams, ...Object.fromEntries(added) };
    return url;
  });

  /** For `[speculativeLink]`. Empty where nothing is to be prepared. */
  readonly ahead = computed(() => {
    const url = this.url();
    const { rendering } = this.store.configuration();
    return url && rendering?.ahead !== 'nothing'
      ? this.router.serializeUrl(url)
      : '';
  });

  constructor() {
    effect(() => {
      this.link.routerLink = this.url();
    });
  }
}
