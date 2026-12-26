import { Component, computed, inject } from '@angular/core';
import { numberIn } from '@marketplace/core/catalog/util';
import { WidgetFrame } from '@marketplace/core/widgets/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { PricingStore } from '@marketplace/listing/pricing/data-access';
import { PriceRatingDial } from '../price-rating-dial/price-rating-dial';
import {
  PriceRatingOptions,
  readPriceRatingOptions,
} from '../price-rating-options';
import { PriceRatingStanding } from '../price-rating-standing';
import { PriceRatingSteps } from '../price-rating-steps/price-rating-steps';

/** The price in percent of what others ask. */
const marketShare = (market: number | undefined, asked: number) =>
  market ? Math.round((asked / market) * 100) : undefined;

const TONES = ['success', 'warning', 'danger'] as const;

/** How the price compares to others like it. */
@Component({
  selector: 'listing-price-rating-widget',
  imports: [PriceRatingDial, PriceRatingSteps, WidgetFrame],
  templateUrl: './price-rating-widget.html',
  styles: `
    :host {
      display: block;
    }
  `,
})
export class PriceRatingWidget {
  private readonly widget = injectWidget<PriceRatingOptions>();
  protected readonly label = this.widget.label;
  private readonly store = inject(PricingStore);
  protected readonly listingId = this.widget.context['listingId'];
  protected readonly design = this.widget.design ?? 'steps';
  protected readonly options = readPriceRatingOptions(this.widget.options);
  protected readonly listing = this.store.one(() => this.listingId);
  protected readonly value = computed(() => {
    const listing = this.listing.hasValue() ? this.listing.value() : undefined;
    return (
      listing &&
      marketShare(
        numberIn(listing.attributes['market-price']),
        listing.price.amount,
      )
    );
  });
  protected readonly standing = computed(
    (): PriceRatingStanding | undefined => {
      const { levels } = this.options;
      const value = this.value();
      if (value === undefined) return undefined;
      const level = Math.max(
        0,
        levels.findLastIndex(({ from }) => value >= from),
      );
      const { name, text } = levels[level];
      return {
        level,
        name,
        text,
        value,
        tone: TONES[Math.floor((level / levels.length) * TONES.length)],
      };
    },
  );
}
