import { Component, computed, inject } from '@angular/core';
import { WidgetFrame } from '@marketplace/core/widgets/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { DealsStore } from '@marketplace/discovery/deals/data-access';
import { DealOfTheDayHero } from '../deal-of-the-day-hero/deal-of-the-day-hero';
import {
  DealOfTheDayOptions,
  readDealOfTheDayOptions,
} from '../deal-of-the-day-options';
import { DealOfTheDayTile } from '../deal-of-the-day-tile/deal-of-the-day-tile';
import { savedOn } from '../saved-on';

/** What costs least compared to before, for one day. */
@Component({
  selector: 'discovery-deal-of-the-day-widget',
  imports: [DealOfTheDayHero, DealOfTheDayTile, WidgetFrame],
  templateUrl: './deal-of-the-day-widget.html',
  styles: `
    :host {
      display: block;
    }
  `,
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
