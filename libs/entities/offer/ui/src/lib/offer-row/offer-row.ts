import { Component, input } from '@angular/core';
import {
  DatePipe,
  MoneyPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';
import { CardLink } from '@marketplace/design-system/card';
import { Icon } from '@marketplace/design-system/icon';
import { Offer } from '@marketplace/entities/offer/model';

import { MarketLink } from '@marketplace/core/navigation/ui';

import { OfferLabel } from '../offer-label/offer-label';
import { OfferTitlePipe } from '../offer-title-pipe';

/** One line in a list. Facts leave from the right when there is less room. */
@Component({
  selector: 'entity-offer-row',
  imports: [
    CardLink,
    DatePipe,
    Icon,
    MarketLink,
    MoneyPipe,
    OfferLabel,
    OfferTitlePipe,
    TextPipe,
  ],
  templateUrl: './offer-row.html',
  styleUrl: './offer-row.scss',
})
export class OfferRow {
  readonly offer = input.required<Offer>();
  /** The page about it, within the market: `listing/details/listing-details/demo:12`. */
  readonly link = input<string>();
}
