import { Component, input } from '@angular/core';
import {
  DatePipe,
  MoneyPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';

import { Offer } from '@marketplace/entities/offer/model';

import { OfferLabel } from '../offer-label/offer-label';

/** Everything known about it, for a details page or a print. Leaves out what isn't filled in. */
@Component({
  selector: 'entity-offer-summary',
  imports: [DatePipe, MoneyPipe, OfferLabel, TextPipe],
  templateUrl: './offer-summary.html',
  styleUrl: './offer-summary.scss',
})
export class OfferSummary {
  readonly offer = input.required<Offer>();
}
