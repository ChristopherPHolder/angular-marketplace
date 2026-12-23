import { Component, computed, input } from '@angular/core';
import {
  DatePipe,
  MoneyPipe,
  NumberPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';

import { Offer } from '@marketplace/entities/offer/model';

import { OfferTitlePipe } from '../offer-title-pipe';

/** All offers as one table for paper, with sums below. */
@Component({
  selector: 'entity-offer-list-sheet',
  imports: [DatePipe, MoneyPipe, NumberPipe, OfferTitlePipe, TextPipe],
  templateUrl: './offer-list-sheet.html',
  styleUrl: './offer-list-sheet.scss',
})
export class OfferListSheet {
  readonly offers = input.required<readonly Offer[]>();
  /** Where one of them is, without the id. */
  readonly link = input<string>();

  protected readonly sums = computed(() => {
    const all = this.offers();
    return {
      amount: all.reduce((total, one) => total + (one.amount?.amount ?? 0), 0),
      askingPrice: all.reduce(
        (total, one) => total + (one.askingPrice?.amount ?? 0),
        0,
      ),
      counterAmount: all.reduce(
        (total, one) => total + (one.counterAmount?.amount ?? 0),
        0,
      ),
    };
  });
  protected readonly currency = computed(
    () => this.offers().find((one) => one.amount)?.amount?.currency ?? 'EUR',
  );

  protected print(): void {
    globalThis.print?.();
  }
}
