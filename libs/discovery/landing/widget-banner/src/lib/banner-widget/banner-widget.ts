import { Component, computed, signal } from '@angular/core';
import { injectWidget } from '@marketplace/core/widgets/util';
import { BannerBar } from '../banner-bar/banner-bar';
import { BannerCard } from '../banner-card/banner-card';
import { BannerCompact } from '../banner-compact/banner-compact';
import { BannerCorner } from '../banner-corner/banner-corner';
import { BannerFull } from '../banner-full/banner-full';
import { BannerOptions, readBannerOptions } from '../banner-options';
import { BannerSkeleton } from '../banner-skeleton/banner-skeleton';

/** News for everybody: a sale, a new category, longer opening hours. */
@Component({
  selector: 'discovery-banner-widget',
  imports: [
    BannerBar,
    BannerCard,
    BannerCompact,
    BannerCorner,
    BannerFull,
    BannerSkeleton,
  ],
  templateUrl: './banner-widget.html',
  styles: `
    :host {
      display: block;
      container-type: inline-size;
    }
    :host:empty {
      display: none;
    }
  `,
})
export class BannerWidget {
  private readonly widget = injectWidget<BannerOptions>();
  protected readonly design = this.widget.design ?? 'full';
  protected readonly options = readBannerOptions(this.widget.options);
  protected readonly isClosed = signal(false);
  protected readonly isShown = computed(() => !this.isClosed());
}
