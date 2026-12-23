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
import { ShipmentRow } from '@marketplace/entities/shipment/ui';
import { IncomingStore } from '@marketplace/quality/incoming/data-access';

const REQUEST: ListRequest = { pageSize: 6 };
const STATES = [
  { status: 'preparing', label: 'Being prepared' },
  { status: 'sent', label: 'On its way' },
  { status: 'delayed', label: 'Delayed' },
  { status: 'out-for-delivery', label: 'Arrives today' },
] as const;
const LINKS: readonly PageLink[] = [
  {
    path: 'quality/incoming',
    label: 'Incoming inspections',
    hint: 'Deliveries waiting to be checked.',
  },
  {
    path: 'quality/incoming/inspect-a-delivery',
    label: 'Inspect a delivery',
    hint: 'Check a sample before goods go on the shelf.',
  },
  {
    path: 'quality/incoming/reject-a-batch',
    label: 'Reject a batch',
    hint: 'Send back goods that fail.',
  },
];

/** How much passes on first check. */
@Component({
  selector: 'quality-acceptance-rate-page',
  imports: [
    EmptyState,
    ErrorMessage,
    LoadingState,
    NumberPipe,
    PageHeading,
    PageLayout,
    PageLinks,
    ShipmentRow,
    Slot,
    Stat,
    StatGroup,
    TextPipe,
  ],
  templateUrl: './acceptance-rate-page.html',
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
export class AcceptanceRatePage {
  private readonly store = inject(IncomingStore);

  protected readonly list = this.store.list(() => REQUEST);
  protected readonly counts = {
    preparing: this.store.count({ status: 'preparing' }),
    sent: this.store.count({ status: 'sent' }),
    delayed: this.store.count({ status: 'delayed' }),
    'out-for-delivery': this.store.count({ status: 'out-for-delivery' }),
  };
  protected readonly states = STATES;
  protected readonly links = LINKS;

  constructor() {
    describePage(() => ({
      title: 'Acceptance rate',
      description: 'How much passes on first check.',
      isPrivate: true,
    }));
  }
}
