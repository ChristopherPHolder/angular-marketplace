import { Component, input } from '@angular/core';
import { StatusWay } from '@marketplace/core/processes/ui';
import {
  PAYOUT_STATUSES,
  Payout,
  PayoutStatus,
} from '@marketplace/entities/payout/model';

const WAY: readonly PayoutStatus[] = ['scheduled', 'sent', 'paid'];

/** What there is to know about this payout. */
@Component({
  selector: 'quoting-incentive-plan-page-story',
  imports: [StatusWay],
  template: `<core-status-way
    [status]="payout().status"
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
export class IncentivePlanPageStory {
  readonly payout = input.required<Payout>();

  protected readonly statuses = PAYOUT_STATUSES;
  protected readonly way = WAY;
}
