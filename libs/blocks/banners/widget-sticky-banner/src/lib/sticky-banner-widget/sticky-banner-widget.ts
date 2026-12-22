import { Component, inject, signal } from '@angular/core';
import { BannersStore } from '@marketplace/blocks/banners/data-access';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { EmptyState } from '@marketplace/design-system/empty-state';
import { StickyBannerBottomBar } from '../sticky-banner-bottom-bar/sticky-banner-bottom-bar';
import { StickyBannerCornerCard } from '../sticky-banner-corner-card/sticky-banner-corner-card';
import {
  StickyBannerOptions,
  readStickyBannerOptions,
} from '../sticky-banner-options';
import { StickyBannerSideTab } from '../sticky-banner-side-tab/sticky-banner-side-tab';
import { StickyBannerSkeleton } from '../sticky-banner-skeleton/sticky-banner-skeleton';

/**
 * A promotion that stays in view while somebody looks around, until they close
 * it.
 */
@Component({
  selector: 'blocks-sticky-banner-widget',
  imports: [
    EmptyState,
    ErrorMessage,
    StickyBannerBottomBar,
    StickyBannerCornerCard,
    StickyBannerSideTab,
    StickyBannerSkeleton,
    TextPipe,
  ],
  templateUrl: './sticky-banner-widget.html',
  styles: `
    :host {
      display: contents;
    }
  `,
  host: {
    '[hidden]': `options.whenEmpty === 'hide' && ((promotions.hasValue() && !promotions.value().items.length))`,
  },
})
export class StickyBannerWidget {
  private readonly widget = injectWidget<StickyBannerOptions>();
  private readonly store = inject(BannersStore);
  protected readonly design = this.widget.design ?? 'bottom-bar';
  protected readonly options = readStickyBannerOptions(this.widget.options);
  protected readonly promotions = this.store.promotions(() => ({
    filters: { status: 'active' },
    sort: 'endsAt',
    pageSize: 1,
  }));
  protected readonly isClosed = signal(false);
}
