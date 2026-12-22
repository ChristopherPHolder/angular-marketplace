import { Component, afterNextRender, computed, inject } from '@angular/core';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { EmptyState } from '@marketplace/design-system/empty-state';
import {
  RecommendationsStore,
  SeenListings,
} from '@marketplace/discovery/recommendations/data-access';
import { RecentlyViewedCarousel } from '../recently-viewed-carousel/recently-viewed-carousel';
import { RecentlyViewedCompact } from '../recently-viewed-compact/recently-viewed-compact';
import { RecentlyViewedFull } from '../recently-viewed-full/recently-viewed-full';
import {
  RecentlyViewedOptions,
  readRecentlyViewedOptions,
} from '../recently-viewed-options';
import { RecentlyViewedRows } from '../recently-viewed-rows/recently-viewed-rows';
import { RecentlyViewedSkeleton } from '../recently-viewed-skeleton/recently-viewed-skeleton';
import { RecentlyViewedTable } from '../recently-viewed-table/recently-viewed-table';

/** What somebody looked at before, in case it was the right one after all. */
@Component({
  selector: 'discovery-recently-viewed-widget',
  imports: [
    EmptyState,
    ErrorMessage,
    RecentlyViewedCarousel,
    RecentlyViewedCompact,
    RecentlyViewedFull,
    RecentlyViewedRows,
    RecentlyViewedSkeleton,
    RecentlyViewedTable,
    TextPipe,
  ],
  templateUrl: './recently-viewed-widget.html',
  styles: `
    :host {
      display: block;
      container-type: inline-size;
    }
    h2 {
      margin: 0 0 calc(var(--space) * 4);
      font: 600 1.375rem / 1.3 var(--font-heading);
      text-wrap: balance;
    }
  `,
  host: {
    '[hidden]': `options.whenEmpty === 'hide' && ((listings.hasValue() && !shown().length))`,
  },
})
export class RecentlyViewedWidget {
  private readonly widget = injectWidget<RecentlyViewedOptions>();
  protected readonly label = this.widget.label;
  private readonly store = inject(RecommendationsStore);
  private readonly seen = inject(SeenListings);
  private readonly listingId = this.widget.context['listingId'];
  private readonly remembered = afterNextRender(() => {
    if (this.listingId) this.seen.remember(this.listingId);
  });
  protected readonly design = this.widget.design ?? 'full';
  protected readonly options = readRecentlyViewedOptions(this.widget.options);
  protected readonly listings = this.seen.list();
  protected readonly shown = computed(() =>
    (this.listings.hasValue() ? (this.listings.value() ?? []) : [])
      .filter(({ id }) => id !== this.listingId)
      .slice(0, this.options.count),
  );
}
