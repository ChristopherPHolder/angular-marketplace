import { Component, computed, input } from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Badge } from '@marketplace/design-system/badge';
import {
  OFFER_STATUSES,
  Offer,
  offerOption,
} from '@marketplace/entities/offer/model';

/** Where it stands, in a word and a color: waiting for an answer, counter-offer, accepted, paid, declined, withdrawn, expired. */
@Component({
  selector: 'entity-offer-label',
  imports: [Badge, TextPipe],
  templateUrl: './offer-label.html',
  styleUrl: './offer-label.scss',
})
export class OfferLabel {
  readonly offer = input.required<Offer>();

  protected readonly status = computed(() =>
    offerOption(OFFER_STATUSES, this.offer().status),
  );
}
