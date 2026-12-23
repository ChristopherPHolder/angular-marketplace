import { Service, inject } from '@angular/core';
import { Router } from '@angular/router';
import { MarketStore } from '@marketplace/core/configuration/util';
import { marketUrl } from '@marketplace/core/navigation/util';
import { safeReturnUrl } from '@marketplace/toolkit/urls';

/** Pages of `account/access` that somebody only visits on the way to another one. */
type Stop = '' | '/confirm-identity' | '/choose-a-company';

/** People come here from somewhere, and want to go on there. */
@Service()
export class WayBack {
  private readonly router = inject(Router);
  private readonly market = inject(MarketStore);

  /** Opens one of our pages, and remembers where somebody was. */
  async detour(stop: Stop, params: Readonly<Record<string, string>> = {}) {
    await this.router.navigate([this.address(`account/access${stop}`)], {
      queryParams: { ...params, returnTo: this.router.url },
    });
  }

  /**
   * On to where they were, or to the start page.
   *
   * @param returnTo from the address, so it can be anything. Only paths of this app are followed.
   */
  async follow(returnTo: string | undefined): Promise<void> {
    await this.router.navigateByUrl(
      safeReturnUrl(returnTo, this.address('')),
      // Going back must not lead to a form that is done.
      { replaceUrl: true },
    );
  }

  private address(path: string): string {
    return marketUrl(this.market.configuration().market, path);
  }
}
