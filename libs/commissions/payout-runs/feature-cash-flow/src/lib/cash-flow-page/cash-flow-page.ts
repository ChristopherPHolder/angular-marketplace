import { Component, inject } from '@angular/core';
import { PayoutRunsStore } from '@marketplace/commissions/payout-runs/data-access';
import { ListRequest } from '@marketplace/core/api/util';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import {
  Arrangement,
  Each,
  PageHeading,
  PageLayout,
  Slot,
} from '@marketplace/core/layout/ui';
import { NumberPipe, TextPipe } from '@marketplace/core/localization/ui';
import { PageLink, PageLinks } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { EmptyState } from '@marketplace/design-system/empty-state';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { Stat, StatGroup } from '@marketplace/design-system/stat';
import { PayoutCard } from '@marketplace/entities/payout/ui';

const REQUEST: ListRequest = { pageSize: 6 };
const STATES = [
  { status: 'scheduled', label: 'Planned' },
  { status: 'held', label: 'On hold' },
  { status: 'sent', label: 'On its way' },
  { status: 'paid', label: 'Arrived' },
] as const;
const LINKS: readonly PageLink[] = [
  {
    path: 'commissions/payout-runs',
    label: 'Payout runs',
    hint: 'Payouts scheduled, sent and held.',
  },
  {
    path: 'commissions/payout-runs/schedule-a-payout-run',
    label: 'Schedule a payout run',
    hint: 'Pay everybody who is due, in one go.',
  },
  {
    path: 'commissions/payout-runs/hold-a-payout',
    label: 'Hold a payout',
    hint: 'Stop a payment while something is unclear.',
  },
];

/** Money in, money held and money about to leave. */
@Component({
  selector: 'commissions-cash-flow-page',
  imports: [
    Arrangement,
    Each,
    EmptyState,
    ErrorMessage,
    LoadingState,
    NumberPipe,
    PageHeading,
    PageLayout,
    PageLinks,
    PayoutCard,
    Slot,
    Stat,
    StatGroup,
    TextPipe,
  ],
  templateUrl: './cash-flow-page.html',
  styles: `
    h2 {
      margin: 0 0 calc(var(--space) * 4);
      font: 600 1.375rem / 1.3 var(--font-heading);
    }
    ds-stat-group {
      display: block;
      margin-block-end: calc(var(--space) * 8);
    }
    core-page-links {
      display: block;
      margin-block-start: calc(var(--space) * 8);
    }
  `,
})
export class CashFlowPage {
  private readonly store = inject(PayoutRunsStore);

  protected readonly list = this.store.list(() => REQUEST);
  protected readonly counts = {
    scheduled: this.store.count({ status: 'scheduled' }),
    held: this.store.count({ status: 'held' }),
    sent: this.store.count({ status: 'sent' }),
    paid: this.store.count({ status: 'paid' }),
  };
  protected readonly states = STATES;
  protected readonly links = LINKS;

  constructor() {
    describePage(() => ({
      title: 'Cash flow',
      description: 'Money in, money held and money about to leave.',
      isPrivate: true,
    }));
  }
}
