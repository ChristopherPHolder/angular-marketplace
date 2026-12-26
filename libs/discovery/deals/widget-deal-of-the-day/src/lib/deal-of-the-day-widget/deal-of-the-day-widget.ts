import { Component, computed, inject } from '@angular/core';
import { Texts } from '@marketplace/core/localization/util';
import { WidgetFrame } from '@marketplace/core/widgets/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { DealsStore } from '@marketplace/discovery/deals/data-access';
import {
  PictureCard,
  injectCardPictures,
} from '@marketplace/entities/listing/ui';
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
  imports: [DealOfTheDayHero, DealOfTheDayTile, PictureCard, WidgetFrame],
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
  /** What got cheapest first. */
  private readonly deals = computed(() => {
    const all = this.listings.hasValue()
      ? (this.listings.value()?.items ?? [])
      : [];
    return all
      .toSorted((one, other) => savedOn(other) - savedOn(one))
      .filter((one) => savedOn(one) > 0);
  });
  protected readonly listing = computed(() => this.deals()[0]);
  private readonly texts = inject(Texts);
  private readonly toPictures = injectCardPictures();
  protected readonly pictures = computed(() => {
    const deals = this.deals().slice(0, 4);
    return this.toPictures(deals).map((one, index) => ({
      ...one,
      note: `${one.note} (${this.texts.amount(-savedOn(deals[index]), '%')})`,
    }));
  });
  protected readonly saved = computed(() => {
    const listing = this.listing();
    return listing ? savedOn(listing) : 0;
  });
}
