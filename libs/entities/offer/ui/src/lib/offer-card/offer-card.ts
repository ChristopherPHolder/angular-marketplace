import { Component, computed, input } from '@angular/core';
import { DatePipe, TextPipe } from '@marketplace/core/localization/ui';
import { Badge } from '@marketplace/design-system/badge';
import { Card, CardLink } from '@marketplace/design-system/card';
import { Icon } from '@marketplace/design-system/icon';
import {
  OFFER_STATUSES,
  Offer,
  offerOption,
  offerTitle,
} from '@marketplace/entities/offer/model';

import { MarketLink } from '@marketplace/core/navigation/ui';

import { OfferHighlight } from '../offer-highlight/offer-highlight';

/** Offer for a grid or a page. The slot `actions` is for buttons. */
@Component({
  selector: 'entity-offer-card',
  imports: [
    Badge,
    Card,
    CardLink,
    DatePipe,
    Icon,
    MarketLink,
    OfferHighlight,
    TextPipe,
  ],
  templateUrl: './offer-card.html',
  styleUrl: './offer-card.scss',
})
export class OfferCard {
  readonly offer = input.required<Offer>();
  /** The page about it, within the market: `listing/details/listing-details/demo:12`. */
  readonly link = input<string>();

  protected readonly title = computed(() => offerTitle(this.offer()));
  protected readonly status = computed(() =>
    offerOption(OFFER_STATUSES, this.offer().status),
  );
}
