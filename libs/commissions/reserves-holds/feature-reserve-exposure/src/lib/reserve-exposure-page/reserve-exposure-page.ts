import { Component, inject } from '@angular/core';
import { ReservesHoldsStore } from '@marketplace/commissions/reserves-holds/data-access';
import { ListRequest } from '@marketplace/core/api/util';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { NumberPipe, TextPipe } from '@marketplace/core/localization/ui';
import { PageLink, PageLinks } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { EmptyState } from '@marketplace/design-system/empty-state';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { Stat, StatGroup } from '@marketplace/design-system/stat';
import { PaymentRow } from '@marketplace/entities/payment/ui';

const REQUEST: ListRequest = { pageSize: 6 };
const STATES = [
  { status: 'pending', label: 'In progress' },
  { status: 'authorized', label: 'Reserved' },
  { status: 'paid', label: 'Paid' },
  { status: 'partly-refunded', label: 'Partly refunded' },
] as const;
const LINKS: readonly PageLink[] = [
  {
    path: 'commissions/reserves-holds',
    label: 'Rolling reserves',
    hint: 'Payments with a part held back.',
  },
  {
    path: 'commissions/reserves-holds/set-a-reserve',
    label: 'Set a reserve',
    hint: 'Keep a share back where the risk is high.',
  },
  {
    path: 'commissions/reserves-holds/release-a-reserve',
    label: 'Release a reserve',
    hint: 'Give back what no longer needs holding.',
  },
];

/** How much is held against how much could go wrong. */
@Component({
  selector: 'commissions-reserve-exposure-page',
  imports: [
    EmptyState,
    ErrorMessage,
    LoadingState,
    NumberPipe,
    PageHeading,
    PageLayout,
    PageLinks,
    PaymentRow,
    Slot,
    Stat,
    StatGroup,
    TextPipe,
  ],
  templateUrl: './reserve-exposure-page.html',
  styles: `
    h2 {
      margin: 0 0 calc(var(--space) * 4);
      font: 600 1.375rem / 1.3 var(--font-heading);
    }
    ds-stat-group {
      display: block;
      margin-block-end: calc(var(--space) * 8);
    }
    ul {
      display: grid;
      gap: calc(var(--space) * 3);
      margin: 0;
      padding: 0;
      list-style: none;
    }
    core-page-links {
      display: block;
      margin-block-start: calc(var(--space) * 8);
    }
  `,
})
export class ReserveExposurePage {
  private readonly store = inject(ReservesHoldsStore);

  protected readonly list = this.store.list(() => REQUEST);
  protected readonly counts = {
    pending: this.store.count({ status: 'pending' }),
    authorized: this.store.count({ status: 'authorized' }),
    paid: this.store.count({ status: 'paid' }),
    'partly-refunded': this.store.count({ status: 'partly-refunded' }),
  };
  protected readonly states = STATES;
  protected readonly links = LINKS;

  constructor() {
    describePage(() => ({
      title: 'Reserve exposure',
      description: 'How much is held against how much could go wrong.',
      isPrivate: true,
    }));
  }
}
