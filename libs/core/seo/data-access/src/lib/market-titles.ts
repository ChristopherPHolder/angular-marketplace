import {
  EnvironmentProviders,
  Service,
  inject,
  makeEnvironmentProviders,
} from '@angular/core';
import { RouterStateSnapshot, TitleStrategy } from '@angular/router';
import { Seo } from './seo';

/**
 * Puts the `title` of a route through the market's texts and adds its name. A
 * page that knows better, such as the name of a listing, says so itself with
 * `describePage()`, and keeps that while only the query changes.
 */
@Service({ autoProvided: false })
export class MarketTitles extends TitleStrategy {
  private readonly seo = inject(Seo);
  private last: string | undefined;

  override updateTitle(snapshot: RouterStateSnapshot): void {
    const [path] = snapshot.url.split('?');
    const title = this.buildTitle(snapshot);
    if (title && path !== this.last) this.seo.describe({ title });
    this.last = path;
  }
}

/** Goes where the router is provided. */
export function provideMarketTitles(): EnvironmentProviders {
  return makeEnvironmentProviders([
    { provide: TitleStrategy, useClass: MarketTitles },
  ]);
}
