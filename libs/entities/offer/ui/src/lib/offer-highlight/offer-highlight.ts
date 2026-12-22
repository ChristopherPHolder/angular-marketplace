import { Component, computed, input } from '@angular/core';
import {
  MoneyPipe,
  NumberPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';

import {
  Offer,
  amountOnTheTable,
  belowAskingPrice,
} from '@marketplace/entities/offer/model';

/** What people look for in an offer. Cards, headers and hover cards share it. */
@Component({
  selector: 'entity-offer-highlight',
  imports: [MoneyPipe, NumberPipe, TextPipe],
  templateUrl: './offer-highlight.html',
  styleUrl: './offer-highlight.scss',
})
export class OfferHighlight {
  readonly offer = input.required<Offer>();

  protected readonly amount = computed(() => amountOnTheTable(this.offer()));
  protected readonly below = computed(() => belowAskingPrice(this.offer()));
}
