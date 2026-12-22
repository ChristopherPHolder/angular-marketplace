import { Component, computed, inject } from '@angular/core';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { EmptyState } from '@marketplace/design-system/empty-state';
import { DealsStore } from '@marketplace/discovery/deals/data-access';
import { DealOfTheDayHero } from '../deal-of-the-day-hero/deal-of-the-day-hero';
import {
  DealOfTheDayOptions,
  readDealOfTheDayOptions,
} from '../deal-of-the-day-options';
import { DealOfTheDaySkeleton } from '../deal-of-the-day-skeleton/deal-of-the-day-skeleton';
import { DealOfTheDayStrip } from '../deal-of-the-day-strip/deal-of-the-day-strip';
import { DealOfTheDayTile } from '../deal-of-the-day-tile/deal-of-the-day-tile';
import { savedOn } from '../saved-on';

/** What costs least compared to before, for one day. */
@Component({
  selector: 'discovery-deal-of-the-day-widget',
  imports: [
    DealOfTheDayHero,
    DealOfTheDaySkeleton,
    DealOfTheDayStrip,
    DealOfTheDayTile,
    EmptyState,
    ErrorMessage,
    TextPipe,
  ],
  templateUrl: './deal-of-the-day-widget.html',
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
    '[hidden]': `options.whenEmpty === 'hide' && ((listings.hasValue() && !listing()))`,
  },
})
export class DealOfTheDayWidget {
  private readonly widget = injectWidget<DealOfTheDayOptions>();
  protected readonly label = this.widget.label;
  private readonly store = inject(DealsStore);
  protected readonly design = this.widget.design ?? 'hero';
  protected readonly options = readDealOfTheDayOptions(this.widget.options);
  protected readonly listings = this.store.list(() => ({
    sort: '-favorites',
    filters: { status: 'live' },
    pageSize: 48,
  }));
  /** The one that got cheapest. */
  protected readonly listing = computed(() => {
    const all = this.listings.hasValue()
      ? (this.listings.value()?.items ?? [])
      : [];
    return all
      .toSorted((one, other) => savedOn(other) - savedOn(one))
      .find((one) => savedOn(one) > 0);
  });
  protected readonly saved = computed(() => {
    const listing = this.listing();
    return listing ? savedOn(listing) : 0;
  });
}
