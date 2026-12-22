import { Component, computed, input } from '@angular/core';
import {
  AmountPipe,
  DatePipe,
  MoneyPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { Badge } from '@marketplace/design-system/badge';
import { Icon } from '@marketplace/design-system/icon';
import { TableContainer } from '@marketplace/design-system/table';
import { Quote, bestQuote, extraCost } from '@marketplace/entities/quote/model';

/**
 * Offers for the same thing side by side: the prices, and which one has what.
 * What all of them have comes last, because it decides nothing.
 */
@Component({
  selector: 'services-offer-comparison',
  imports: [
    AmountPipe,
    Badge,
    DatePipe,
    Icon,
    MarketLink,
    MoneyPipe,
    TableContainer,
    TextPipe,
  ],
  templateUrl: './offer-comparison.html',
  styleUrl: './offer-comparison.scss',
})
export class OfferComparison {
  readonly offers = input.required<readonly Quote[]>();
  /** The one this page is about. */
  readonly current = input.required<string>();

  protected readonly cheapest = computed(() => bestQuote(this.offers())?.id);
  protected readonly columns = computed(() =>
    this.offers().map((offer) => ({ offer, extra: extraCost(offer) })),
  );
  protected readonly hasExtra = computed(() =>
    this.columns().some(({ extra }) => extra !== undefined),
  );
  protected readonly parts = computed(() => {
    const offers = this.offers();
    const names = new Set(offers.flatMap(({ includes }) => includes));
    return [...names]
      .map((name) => ({
        name,
        has: offers.map(({ includes }) => includes.includes(name)),
      }))
      .sort(
        (one, other) =>
          Number(one.has.every(Boolean)) - Number(other.has.every(Boolean)),
      );
  });
}
