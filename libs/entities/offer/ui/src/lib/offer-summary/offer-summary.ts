import { Component, computed, input } from '@angular/core';
import {
  DatePipe,
  MoneyPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';
import { Badge } from '@marketplace/design-system/badge';
import {
  OFFER_STATUSES,
  Offer,
  offerOption,
} from '@marketplace/entities/offer/model';

/** Everything known about it, for a details page or a print. Leaves out what isn't filled in. */
@Component({
  selector: 'entity-offer-summary',
  imports: [Badge, DatePipe, MoneyPipe, TextPipe],
  templateUrl: './offer-summary.html',
  styleUrl: './offer-summary.scss',
})
export class OfferSummary {
  readonly offer = input.required<Offer>();

  protected readonly status = computed(() =>
    offerOption(OFFER_STATUSES, this.offer().status),
  );
}
