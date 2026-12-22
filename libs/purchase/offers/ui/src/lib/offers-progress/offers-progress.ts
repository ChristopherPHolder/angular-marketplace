import { Component, input } from '@angular/core';
import { StatusWay } from '@marketplace/core/processes/ui';
import { OFFER_STATUSES, OfferStatus } from '@marketplace/entities/offer/model';

const WAY: readonly OfferStatus[] = ['open', 'countered', 'accepted', 'paid'];

/** How far one is on its usual way from “Waiting for an answer” to “Paid”. */
@Component({
  selector: 'purchase-offers-progress',
  imports: [StatusWay],
  template: `<core-status-way
    [status]="status()"
    [statuses]="statuses"
    [way]="way"
  />`,
})
export class OffersProgress {
  readonly status = input.required<OfferStatus>();

  protected readonly statuses = OFFER_STATUSES;
  protected readonly way = WAY;
}
