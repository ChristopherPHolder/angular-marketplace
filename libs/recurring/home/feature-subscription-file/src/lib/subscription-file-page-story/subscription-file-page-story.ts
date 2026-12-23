import { Component, input } from '@angular/core';
import { StatusWay } from '@marketplace/core/processes/ui';
import {
  SUBSCRIPTION_STATUSES,
  Subscription,
  SubscriptionStatus,
} from '@marketplace/entities/subscription/model';

const WAY: readonly SubscriptionStatus[] = ['trial', 'active', 'overdue'];

/** What there is to know about this subscription. */
@Component({
  selector: 'recurring-subscription-file-page-story',
  imports: [StatusWay],
  template: `<core-status-way
    [status]="subscription().status"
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
export class SubscriptionFilePageStory {
  readonly subscription = input.required<Subscription>();

  protected readonly statuses = SUBSCRIPTION_STATUSES;
  protected readonly way = WAY;
}
