import { Component, input } from '@angular/core';
import { StatusWay } from '@marketplace/core/processes/ui';
import {
  RATE_CARD_STATUSES,
  RateCard,
  RateCardStatus,
} from '@marketplace/entities/rate-card/model';

const WAY: readonly RateCardStatus[] = ['draft', 'active', 'retired'];

/** What there is to know about this rate card. */
@Component({
  selector: 'shipping-desk-rate-card-page-story',
  imports: [StatusWay],
  template: `<core-status-way
    [status]="rateCard().status"
    [statuses]="statuses"
    [way]="way"
  /> `,
  styles: `
    :host {
      display: grid;
      gap: calc(var(--space) * 6);
    }
  `,
})
export class RateCardPageStory {
  readonly rateCard = input.required<RateCard>();

  protected readonly statuses = RATE_CARD_STATUSES;
  protected readonly way = WAY;
}
