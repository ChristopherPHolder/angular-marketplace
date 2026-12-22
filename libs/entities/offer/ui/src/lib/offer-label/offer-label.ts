import { Component, computed, input } from '@angular/core';

import { Icon } from '@marketplace/design-system/icon';
import { Offer, offerTitle } from '@marketplace/entities/offer/model';

import { MarketLink } from '@marketplace/core/navigation/ui';

/** Its name in a line of text, with a small icon. */
@Component({
  selector: 'entity-offer-label',
  imports: [Icon, MarketLink],
  templateUrl: './offer-label.html',
  styleUrl: './offer-label.scss',
})
export class OfferLabel {
  readonly offer = input.required<Offer>();
  /** The page about it, within the market: `listing/details/listing-details/demo:12`. */
  readonly link = input<string>();

  protected readonly title = computed(() => offerTitle(this.offer()));
}
