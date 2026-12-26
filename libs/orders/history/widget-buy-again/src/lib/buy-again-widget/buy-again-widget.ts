import { Component, computed, inject } from '@angular/core';
import { injectWidget } from '@marketplace/core/widgets/util';
import {
  PictureCard,
  injectCardPictures,
} from '@marketplace/entities/listing/ui';
import { HistoryStore } from '@marketplace/orders/history/data-access';
import { boughtBefore } from '@marketplace/orders/history/util';
import { BuyAgainOptions, readBuyAgainOptions } from '../buy-again-options';

/** Enough to find four that are still for sale. */
const TRIES = 12;

/**
 * What somebody bought before and can buy now, what they buy most often first.
 * Nothing for people who never bought here.
 */
@Component({
  selector: 'orders-buy-again-widget',
  imports: [PictureCard],
  template: `<entity-picture-card
    link="orders/history/buy-again"
    [heading]="options.title"
    [pictures]="pictures()"
  />`,
  styles: `
    :host {
      display: block;
    }
  `,
})
export class BuyAgainWidget {
  private readonly widget = injectWidget<BuyAgainOptions>();
  protected readonly options = readBuyAgainOptions(this.widget.options);
  private readonly store = inject(HistoryStore);
  private readonly toPictures = injectCardPictures();

  private readonly orders = this.store.list(() => ({
    sort: '-placedAt',
    pageSize: 50,
  }));
  private readonly listings = this.store.listings(() =>
    boughtBefore(this.orders.hasValue() ? this.orders.value().items : [])
      .slice(0, TRIES)
      .map(({ listingId }) => listingId),
  );
  /** At today’s price, and only what is still there. */
  protected readonly pictures = computed(() => {
    const listings = this.listings.hasValue() ? this.listings.value() : [];
    return this.toPictures(
      (listings ?? []).filter(({ status }) => status === 'live'),
    );
  });
}
