import { Component, computed, input } from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { Moment, Moments, StatusWay } from '@marketplace/core/processes/ui';
import { Link } from '@marketplace/design-system/link';
import {
  CLAIM_STATUSES,
  Claim,
  ClaimStatus,
} from '@marketplace/entities/claim/model';
import { ClaimTitlePipe } from '@marketplace/entities/claim/ui';

/** What happens now, in words. */
const NEXT: Readonly<Partial<Record<ClaimStatus, string>>> = {
  open: 'We have it, and pass it on to the seller.',
  'waiting-for-seller': 'The seller has three days. After that, we decide.',
  'waiting-for-buyer': 'We have a question for you. Open the claim to answer.',
  escalated: 'One of us reads everything now, and decides within two days.',
  decided: 'It is decided. Open the claim to see how.',
};

/** Every state on its way, when it got there, and what happens next. */
@Component({
  selector: 'orders-claim-status-view',
  imports: [ClaimTitlePipe, Link, MarketLink, Moments, StatusWay, TextPipe],
  template: `<div class="head">
      <strong>{{ one() | claimTitle }}</strong>
      <a dsLink [coreMarketLink]="'orders/claims/claim/' + one().id">{{
        'Open the claim' | text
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
export class ClaimStatusView {
  readonly one = input.required<Claim>();

  protected readonly statuses = CLAIM_STATUSES;
  protected readonly way: readonly ClaimStatus[] = [
    'open',
    'waiting-for-seller',
    'escalated',
    'decided',
  ];
  protected readonly next = computed(() => NEXT[this.one().status]);
  protected readonly moments = computed((): readonly Moment[] => [
    { label: 'Opened', at: this.one().openedAt },
    { label: 'Answer by', at: this.one().answerBy },
  ]);
}
