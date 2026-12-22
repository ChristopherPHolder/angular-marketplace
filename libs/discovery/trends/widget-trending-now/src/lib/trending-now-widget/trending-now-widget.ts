import { Component, inject } from '@angular/core';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { EmptyState } from '@marketplace/design-system/empty-state';
import { Link } from '@marketplace/design-system/link';
import { TrendsStore } from '@marketplace/discovery/trends/data-access';
import { TrendingNowCarousel } from '../trending-now-carousel/trending-now-carousel';
import { TrendingNowCompact } from '../trending-now-compact/trending-now-compact';
import { TrendingNowFull } from '../trending-now-full/trending-now-full';
import {
  TrendingNowOptions,
  readTrendingNowOptions,
} from '../trending-now-options';
import { TrendingNowRows } from '../trending-now-rows/trending-now-rows';
import { TrendingNowSkeleton } from '../trending-now-skeleton/trending-now-skeleton';
import { TrendingNowTable } from '../trending-now-table/trending-now-table';

/** Where the most is happening. */
@Component({
  selector: 'discovery-trending-now-widget',
  imports: [
    EmptyState,
    ErrorMessage,
    Link,
    MarketLink,
    TextPipe,
    TrendingNowCarousel,
    TrendingNowCompact,
    TrendingNowFull,
    TrendingNowRows,
    TrendingNowSkeleton,
    TrendingNowTable,
  ],
  templateUrl: './trending-now-widget.html',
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
    a[dsLink] {
      display: inline-block;
      margin-block-start: calc(var(--space) * 4);
    }
  `,
  host: {
    '[hidden]': `options.whenEmpty === 'hide' && ((categories.hasValue() && !categories.value().items.length))`,
  },
})
export class TrendingNowWidget {
  private readonly widget = injectWidget<TrendingNowOptions>();
  protected readonly label = this.widget.label;
  private readonly store = inject(TrendsStore);
  protected readonly design = this.widget.design ?? 'full';
  protected readonly options = readTrendingNowOptions(this.widget.options);
  protected readonly categories = this.store.list(() => ({
    sort: '-listings',
    filters: { status: 'visible' },
    pageSize: this.options.count,
  }));
}
