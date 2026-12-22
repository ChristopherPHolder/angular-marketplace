import { Service, computed, inject } from '@angular/core';
import { NavigationExtras, Router } from '@angular/router';
import { MarketStore } from '@marketplace/core/configuration/util';
import { Modules } from '@marketplace/core/modules/util';
import { marketUrl, visibleItems } from '@marketplace/core/navigation/util';
import { Permissions } from '@marketplace/core/permissions/util';

/** Where people can go in the current market. */
@Service()
export class Navigation {
  private readonly router = inject(Router);
  private readonly market = inject(MarketStore);
  private readonly modules = inject(Modules);
  private readonly permissions = inject(Permissions);

  /** The market's own menu, without what this person can't open. */
  readonly items = computed(() =>
    visibleItems(this.market.configuration().navigation, {
      isOn: (module) => this.modules.isOn(module),
      can: (permission) => this.permissions.can(permission),
    }),
  );

  /** From code, such as after an action. In a template, use `coreMarketLink`. */
  open(
    path: string,
    extras?: Pick<NavigationExtras, 'replaceUrl' | 'state'>,
  ): Promise<boolean> {
    const { market } = this.market.configuration();
    return this.router.navigateByUrl(marketUrl(market, path), extras);
  }
}
