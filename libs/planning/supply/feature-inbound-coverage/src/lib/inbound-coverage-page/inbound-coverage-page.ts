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
import { SupplyStore } from '@marketplace/planning/supply/data-access';

const REQUEST: ListRequest = { pageSize: 6 };
const STATES = [
  { status: 'draft', label: 'Draft' },
  { status: 'waiting', label: 'To approve' },
  { status: 'approved', label: 'Approved' },
  { status: 'ordered', label: 'Ordered' },
] as const;
const LINKS: readonly PageLink[] = [
  {
    path: 'planning/supply',
    label: 'Supply plans',
    hint: 'Orders planned and on the way.',
  },
  {
    path: 'planning/supply/propose-purchases',
    label: 'Propose purchases',
    hint: 'Let the forecast suggest what to buy.',
  },
  {
    path: 'planning/supply/expedite-supply',
    label: 'Expedite supply',
    hint: 'Push an order that will arrive too late.',
  },
];

/** Whether what is coming meets what is expected. */
@Component({
  selector: 'planning-inbound-coverage-page',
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
  templateUrl: './inbound-coverage-page.html',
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
    section,
    core-page-links {
      display: block;
      margin-block-start: calc(var(--space) * 8);
    }
    section h2 {
      margin-block-end: var(--space);
      font-size: 1.125rem;
    }
    section p {
      max-inline-size: 65ch;
      margin: 0;
      color: var(--color-text-muted);
    }
  `,
})
export class InboundCoveragePage {
  private readonly store = inject(SupplyStore);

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
      title: 'Inbound coverage',
      description: 'Whether what is coming meets what is expected.',
      isPrivate: true,
    }));
  }
}
