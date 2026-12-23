import { Component, inject } from '@angular/core';
import { ListRequest } from '@marketplace/core/api/util';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { NumberPipe, TextPipe } from '@marketplace/core/localization/ui';
import { PageLink, PageLinks } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { EmptyState } from '@marketplace/design-system/empty-state';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { Stat, StatGroup } from '@marketplace/design-system/stat';
import { PurchaseOrderRow } from '@marketplace/entities/purchase-order/ui';
import { BackordersStore } from '@marketplace/fulfilment/backorders/data-access';

const REQUEST: ListRequest = { pageSize: 6 };
const STATES = [
  { status: 'draft', label: 'Draft' },
  { status: 'waiting', label: 'To approve' },
  { status: 'approved', label: 'Approved' },
  { status: 'ordered', label: 'Ordered' },
] as const;
const LINKS: readonly PageLink[] = [
  {
    path: 'fulfilment/backorders',
    label: 'Backorders',
    hint: 'Orders waiting for goods to arrive.',
  },
  {
    path: 'fulfilment/backorders/offer-a-substitute',
    label: 'Offer a substitute',
    hint: 'Something similar today beats the right thing next month.',
  },
  {
    path: 'fulfilment/backorders/move-a-promise-date',
    label: 'Move a promise date',
    hint: 'Better to say it early than to miss it.',
  },
];

/** How long customers have been waiting. */
@Component({
  selector: 'fulfilment-backorder-ageing-page',
  imports: [
    EmptyState,
    ErrorMessage,
    LoadingState,
    NumberPipe,
    PageHeading,
    PageLayout,
    PageLinks,
    PurchaseOrderRow,
    Slot,
    Stat,
    StatGroup,
    TextPipe,
  ],
  templateUrl: './backorder-ageing-page.html',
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
export class BackorderAgeingPage {
  private readonly store = inject(BackordersStore);

  protected readonly list = this.store.list(() => REQUEST);
  protected readonly counts = {
    draft: this.store.count({ status: 'draft' }),
    waiting: this.store.count({ status: 'waiting' }),
    approved: this.store.count({ status: 'approved' }),
    ordered: this.store.count({ status: 'ordered' }),
  };
  protected readonly states = STATES;
  protected readonly links = LINKS;

  constructor() {
    describePage(() => ({
      title: 'Backorder ageing',
      description: 'How long customers have been waiting.',
      isPrivate: true,
    }));
  }
}
