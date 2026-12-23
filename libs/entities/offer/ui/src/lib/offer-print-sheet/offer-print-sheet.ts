import { Component, input } from '@angular/core';
import {
  DatePipe,
  MoneyPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';

import { Offer } from '@marketplace/entities/offer/model';

import { OfferLabel } from '../offer-label/offer-label';
import { OfferTitlePipe } from '../offer-title-pipe';

/** One offer on a sheet of paper, with room to sign. */
@Component({
  selector: 'entity-offer-print-sheet',
  imports: [DatePipe, MoneyPipe, OfferLabel, OfferTitlePipe, TextPipe],
  templateUrl: './offer-print-sheet.html',
  styleUrl: './offer-print-sheet.scss',
})
export class OfferPrintSheet {
  readonly offer = input.required<Offer>();

  protected print(): void {
    globalThis.print?.();
  }
}
