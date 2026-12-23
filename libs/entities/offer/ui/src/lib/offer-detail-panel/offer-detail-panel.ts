import { Component, input, signal } from '@angular/core';
import {
  DatePipe,
  MoneyPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';

import { Offer } from '@marketplace/entities/offer/model';

import { OfferTitlePipe } from '../offer-title-pipe';

/** Everything about one offer beside a list, in groups that fold. */
@Component({
  selector: 'entity-offer-detail-panel',
  imports: [DatePipe, MoneyPipe, OfferTitlePipe, TextPipe],
  templateUrl: './offer-detail-panel.html',
  styleUrl: './offer-detail-panel.scss',
})
export class OfferDetailPanel {
  readonly offer = input.required<Offer>();

  protected readonly copied = signal(false);

  protected async copy(): Promise<void> {
    await globalThis.navigator?.clipboard?.writeText(this.offer().id);
    this.copied.set(true);
  }
}
