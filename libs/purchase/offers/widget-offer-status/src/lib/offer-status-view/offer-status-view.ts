import { Component, computed, input } from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { Moment, Moments, StatusWay } from '@marketplace/core/processes/ui';
import { Link } from '@marketplace/design-system/link';
import {
  OFFER_STATUSES,
  Offer,
  OfferStatus,
} from '@marketplace/entities/offer/model';
import { OfferTitlePipe } from '@marketplace/entities/offer/ui';

/** What happens now, in words. */
const NEXT: Readonly<Partial<Record<OfferStatus, string>>> = {
  open: 'The seller has two days to answer.',
  countered: 'The seller would take a little more. It is your turn.',
  accepted: 'They said yes. Pay within two days to keep it.',
  declined: 'They said no. You can try once more with a higher one.',
};

/** Every state on its way, when it got there, and what happens next. */
@Component({
  selector: 'purchase-offer-status-view',
  imports: [Link, MarketLink, Moments, OfferTitlePipe, StatusWay, TextPipe],
  template: `<div class="head">
      <strong>{{ one() | offerTitle }}</strong>
      <a dsLink [coreMarketLink]="'purchase/offers/offer/' + one().id">{{
        'See everything' | text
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
export class OfferStatusView {
  readonly one = input.required<Offer>();

  protected readonly statuses = OFFER_STATUSES;
  protected readonly way: readonly OfferStatus[] = [
    'open',
    'countered',
    'accepted',
    'paid',
  ];
  protected readonly next = computed(() => NEXT[this.one().status]);
  protected readonly moments = computed((): readonly Moment[] => [
    { label: 'Offered', at: this.one().madeAt },
    { label: 'Valid until', at: this.one().expiresAt },
  ]);
}
