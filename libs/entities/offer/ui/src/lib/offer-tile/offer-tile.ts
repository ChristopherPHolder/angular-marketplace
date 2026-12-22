import { Component, input } from '@angular/core';
import { MoneyPipe } from '@marketplace/core/localization/ui';
import { CardLink } from '@marketplace/design-system/card';
import { Icon } from '@marketplace/design-system/icon';
import { Offer } from '@marketplace/entities/offer/model';

import { MarketLink } from '@marketplace/core/navigation/ui';

import { OfferTitlePipe } from '../offer-title-pipe';

/** A small square for a shelf or a dashboard: what it is and one number. */
@Component({
  selector: 'entity-offer-tile',
  imports: [CardLink, Icon, MarketLink, MoneyPipe, OfferTitlePipe],
  templateUrl: './offer-tile.html',
  styleUrl: './offer-tile.scss',
})
export class OfferTile {
  readonly offer = input.required<Offer>();
  /** The page about it, within the market: `listing/details/listing-details/demo:12`. */
  readonly link = input<string>();
}
