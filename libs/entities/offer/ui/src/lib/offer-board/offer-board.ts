import { Component, computed, input } from '@angular/core';
import {
  DatePipe,
  MoneyPipe,
  NumberPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';

import { OFFER_STATUSES, Offer } from '@marketplace/entities/offer/model';
import { MarketLink } from '@marketplace/core/navigation/ui';

import { OfferTitlePipe } from '../offer-title-pipe';

/** Offers in one column for each status, with what each column adds up to. */
@Component({
  selector: 'entity-offer-board',
  imports: [
    DatePipe,
    MarketLink,
    MoneyPipe,
    NumberPipe,
    OfferTitlePipe,
    TextPipe,
  ],
  templateUrl: './offer-board.html',
  styleUrl: './offer-board.scss',
})
export class OfferBoard {
  readonly offers = input.required<readonly Offer[]>();
  /** Where one of them is, without the id. */
  readonly link = input<string>();

  protected readonly columns = computed(() =>
    OFFER_STATUSES.map((status) => {
      const all = this.offers().filter((one) => one.status === status.value);
      return {
        status,
        all,
        sum: all.reduce((total, one) => total + (one.amount?.amount ?? 0), 0),
      };
    }),
  );
  protected readonly currency = computed(
    () => this.offers().find((one) => one.amount)?.amount?.currency ?? 'EUR',
  );
}
