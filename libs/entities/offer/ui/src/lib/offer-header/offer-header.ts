import { Component, computed, input } from '@angular/core';
import {
  DatePipe,
  MoneyPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';
import { Badge } from '@marketplace/design-system/badge';
import { Icon } from '@marketplace/design-system/icon';
import {
  OFFER_STATUSES,
  Offer,
  offerOption,
  offerTitle,
} from '@marketplace/entities/offer/model';

import { OfferHighlight } from '../offer-highlight/offer-highlight';

/** The top of a page about one offer. The slot `actions` is for buttons. */
@Component({
  selector: 'entity-offer-header',
  imports: [Badge, DatePipe, Icon, MoneyPipe, OfferHighlight, TextPipe],
  templateUrl: './offer-header.html',
  styleUrl: './offer-header.scss',
})
export class OfferHeader {
  readonly offer = input.required<Offer>();

  protected readonly title = computed(() => offerTitle(this.offer()));
  protected readonly status = computed(() =>
    offerOption(OFFER_STATUSES, this.offer().status),
  );
}
