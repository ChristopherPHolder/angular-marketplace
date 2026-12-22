import { Component, input } from '@angular/core';
import { DatePipe, TextPipe } from '@marketplace/core/localization/ui';
import { Card, CardLink } from '@marketplace/design-system/card';
import { Icon } from '@marketplace/design-system/icon';
import { Offer } from '@marketplace/entities/offer/model';

import { MarketLink } from '@marketplace/core/navigation/ui';

import { OfferHighlight } from '../offer-highlight/offer-highlight';
import { OfferLabel } from '../offer-label/offer-label';
import { OfferTitlePipe } from '../offer-title-pipe';

/** Offer for a grid or a page. The slot `actions` is for buttons. */
@Component({
  selector: 'entity-offer-card',
  imports: [
    Card,
    CardLink,
    DatePipe,
    Icon,
    MarketLink,
    OfferHighlight,
    OfferLabel,
    OfferTitlePipe,
    TextPipe,
  ],
  templateUrl: './offer-card.html',
  styleUrl: './offer-card.scss',
})
export class OfferCard {
  readonly offer = input.required<Offer>();
  /** The page about it, within the market: `listing/details/listing-details/demo:12`. */
  readonly link = input<string>();
}
