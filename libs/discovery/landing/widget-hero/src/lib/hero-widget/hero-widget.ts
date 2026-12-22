import { Component, computed, inject } from '@angular/core';
import { Router } from '@angular/router';
import { MarketStore } from '@marketplace/core/configuration/util';
import { marketUrl } from '@marketplace/core/navigation/util';
import { Session } from '@marketplace/core/session/util';
import { injectWidget } from '@marketplace/core/widgets/util';
import { LandingStore } from '@marketplace/discovery/landing/data-access';
import { HeroImage } from '../hero-image/hero-image';
import { HeroOptions, readHeroOptions } from '../hero-options';
import { HeroPersonal } from '../hero-personal/hero-personal';
import { HeroProduct } from '../hero-product/hero-product';
import { HeroSearchFirst } from '../hero-search-first/hero-search-first';
import { HeroSkeleton } from '../hero-skeleton/hero-skeleton';
import { HeroVideo } from '../hero-video/hero-video';

/** The first thing people see: what this market is about, and one way in. */
@Component({
  selector: 'discovery-hero-widget',
  imports: [
    HeroImage,
    HeroPersonal,
    HeroProduct,
    HeroSearchFirst,
    HeroSkeleton,
    HeroVideo,
  ],
  templateUrl: './hero-widget.html',
  styles: `
    :host {
      display: block;
      container-type: inline-size;
    }
  `,
})
export class HeroWidget {
  private readonly widget = injectWidget<HeroOptions>();
  private readonly store = inject(LandingStore);
  private readonly market = inject(MarketStore);
  private readonly router = inject(Router);
  private readonly session = inject(Session);
  protected readonly design = this.widget.design ?? 'search-first';
  protected readonly options = readHeroOptions(this.widget.options);
  /** The page can do without them, so it doesn't wait. */
  private readonly newest = this.store.list(() => ({
    sort: '-publishedAt',
    pageSize: 4,
  }));
  protected readonly listings = computed(() =>
    this.newest.hasValue() ? (this.newest.value()?.items ?? []) : [],
  );
  protected readonly person = computed(
    () => this.session.user()?.name.split(' ')[0] ?? '',
  );

  protected search(text: string): void {
    const { market } = this.market.configuration();
    void this.router.navigateByUrl(
      marketUrl(market, `search/results/results?q=${encodeURIComponent(text)}`),
    );
  }
}
