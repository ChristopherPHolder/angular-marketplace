import { Component, computed, inject, signal } from '@angular/core';
import { Actions } from '@marketplace/core/actions/util';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { EmptyState } from '@marketplace/design-system/empty-state';
import {
  ListingSaleMode,
  isListingAvailable,
} from '@marketplace/entities/listing/model';
import { BagStore } from '@marketplace/purchase/bag/data-access';
import { BuyBoxOptions, readBuyBoxOptions } from '../buy-box-options';
import { BuyBoxSkeleton } from '../buy-box-skeleton/buy-box-skeleton';
import { BuyBoxStacked } from '../buy-box-stacked/buy-box-stacked';
import { BuyBoxStickyBar } from '../buy-box-sticky-bar/buy-box-sticky-bar';
import { BuyBoxWay } from '../buy-box-way';

/** Auctions have a box of their own. */
const WAYS: Readonly<Partial<Record<ListingSaleMode, BuyBoxWay>>> = {
  'fixed-price': 'buy',
  offers: 'buy',
  rental: 'ask',
  booking: 'ask',
  contact: 'ask',
};
const ACTIONS = { buy: 'bag.add', ask: 'message.start' } as const;

/**
 * What it costs, and the way to get it: into the bag, or in touch with the
 * seller.
 */
@Component({
  selector: 'purchase-buy-box-widget',
  imports: [
    BuyBoxSkeleton,
    BuyBoxStacked,
    BuyBoxStickyBar,
    EmptyState,
    ErrorMessage,
    TextPipe,
  ],
  templateUrl: './buy-box-widget.html',
  styles: `
    :host {
      display: block;
      container-type: inline-size;
    }
  `,
  host: {
    '[hidden]': `options.whenEmpty === 'hide' && (!listingId || (listing.hasValue() && !way()))`,
  },
})
export class BuyBoxWidget {
  private readonly widget = injectWidget<BuyBoxOptions>();
  private readonly store = inject(BagStore);
  private readonly actions = inject(Actions);
  protected readonly listingId = this.widget.context['listingId'];
  protected readonly design = this.widget.design ?? 'stacked';
  protected readonly options = readBuyBoxOptions(this.widget.options);
  protected readonly listing = this.store.listing(() => this.listingId);
  protected readonly quantity = signal(1);
  protected readonly isAvailable = computed(() => {
    const listing = this.listing.hasValue() ? this.listing.value() : undefined;
    return listing !== undefined && isListingAvailable(listing);
  });
  /** Undefined where this market has nobody to do it. */
  protected readonly way = computed((): BuyBoxWay | undefined => {
    const listing = this.listing.hasValue() ? this.listing.value() : undefined;
    const way = listing && WAYS[listing.saleMode];
    return way && this.actions.isAvailable(ACTIONS[way]) ? way : undefined;
  });

  protected press(): void {
    const listing = this.listing.value();
    const way = this.way();
    if (!listing || !way) return;
    const { id: listingId, sellerId } = listing;
    const more: Record<string, string> =
      way === 'buy' ? { quantity: String(this.quantity()) } : { sellerId };
    void this.actions.run({
      name: ACTIONS[way],
      params: { listingId, ...more },
    });
  }
}
