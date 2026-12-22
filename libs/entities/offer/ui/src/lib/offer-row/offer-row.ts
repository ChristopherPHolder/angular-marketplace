import { Component, computed, input } from '@angular/core';
import {
  DatePipe,
  MoneyPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';
import { Badge } from '@marketplace/design-system/badge';
import { CardLink } from '@marketplace/design-system/card';
import { Icon } from '@marketplace/design-system/icon';
import {
  OFFER_STATUSES,
  Offer,
  offerOption,
  offerTitle,
} from '@marketplace/entities/offer/model';

import { MarketLink } from '@marketplace/core/navigation/ui';

/** One line in a list. Facts leave from the right when there is less room. */
@Component({
  selector: 'entity-offer-row',
  imports: [Badge, CardLink, DatePipe, Icon, MarketLink, MoneyPipe, TextPipe],
  templateUrl: './offer-row.html',
  styleUrl: './offer-row.scss',
})
export class OfferRow {
  readonly offer = input.required<Offer>();
  /** The page about it, within the market: `listing/details/listing-details/demo:12`. */
  readonly link = input<string>();

  protected readonly title = computed(() => offerTitle(this.offer()));
  protected readonly status = computed(() =>
    offerOption(OFFER_STATUSES, this.offer().status),
  );
}
