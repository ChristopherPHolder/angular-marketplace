import { Component, computed, input } from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { Moment, Moments, StatusWay } from '@marketplace/core/processes/ui';
import { Link } from '@marketplace/design-system/link';
import {
  PAYOUT_STATUSES,
  Payout,
  PayoutStatus,
} from '@marketplace/entities/payout/model';
import { PayoutTitlePipe } from '@marketplace/entities/payout/ui';

/** What happens now, in words. */
const NEXT: Readonly<Partial<Record<PayoutStatus, string>>> = {
  scheduled: 'It goes out on the planned day.',
  sent: 'Your bank has it. This can take two days.',
};

/** Every state on its way, when it got there, and what happens next. */
@Component({
  selector: 'earnings-next-payout-view',
  imports: [Link, MarketLink, Moments, PayoutTitlePipe, StatusWay, TextPipe],
  template: `<div class="head">
      <strong>{{ one() | payoutTitle }}</strong>
      <a dsLink [coreMarketLink]="'earnings/payouts/payout/' + one().id">{{
        'All about it' | text
      }}</a>
    </div>
    <core-status-way
      [status]="one().status"
      [statuses]="statuses"
      [way]="way"
    />
    @if (next(); as words) {
      <p>{{ words | text }}</p>
    }
    <core-moments [moments]="moments()" />`,
  styles: `
    .head {
      display: flex;
      flex-wrap: wrap;
      justify-content: space-between;
      gap: calc(var(--space) * 3);
      margin-block-end: calc(var(--space) * 3);
    }
    p {
      margin-block: calc(var(--space) * 3);
    }
  `,
})
export class NextPayoutView {
  readonly one = input.required<Payout>();

  protected readonly statuses = PAYOUT_STATUSES;
  protected readonly way: readonly PayoutStatus[] = [
    'scheduled',
    'sent',
    'paid',
  ];
  protected readonly next = computed(() => NEXT[this.one().status]);
  protected readonly moments = computed((): readonly Moment[] => [
    { label: 'Planned', at: this.one().createdAt },
    { label: 'Arrives', at: this.one().arrivesAt },
  ]);
}
