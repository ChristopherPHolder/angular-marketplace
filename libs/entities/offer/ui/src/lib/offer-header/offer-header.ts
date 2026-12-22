import { Component, input } from '@angular/core';
import {
  DatePipe,
  MoneyPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';
import { Icon } from '@marketplace/design-system/icon';
import { Offer } from '@marketplace/entities/offer/model';

import { OfferHighlight } from '../offer-highlight/offer-highlight';
import { OfferLabel } from '../offer-label/offer-label';
import { OfferTitlePipe } from '../offer-title-pipe';

/** The top of a page about one offer. The slot `actions` is for buttons. */
@Component({
  selector: 'entity-offer-header',
  imports: [
    DatePipe,
    Icon,
    MoneyPipe,
    OfferHighlight,
    OfferLabel,
    OfferTitlePipe,
    TextPipe,
  ],
  templateUrl: './offer-header.html',
  styleUrl: './offer-header.scss',
})
export class OfferHeader {
  readonly offer = input.required<Offer>();
}
