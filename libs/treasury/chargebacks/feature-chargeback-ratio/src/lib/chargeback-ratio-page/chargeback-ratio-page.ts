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
import { ClaimRow } from '@marketplace/entities/claim/ui';
import { ChargebacksStore } from '@marketplace/treasury/chargebacks/data-access';

const REQUEST: ListRequest = { pageSize: 6 };
const STATES = [
  { status: 'open', label: 'Open' },
  { status: 'waiting-for-seller', label: 'Waiting for the seller' },
  { status: 'waiting-for-buyer', label: 'Waiting for the buyer' },
  { status: 'escalated', label: 'We are looking into it' },
] as const;
const LINKS: readonly PageLink[] = [
  {
    path: 'treasury/chargebacks',
    label: 'Chargebacks',
    hint: 'Disputes from banks and card networks.',
  },
  {
    path: 'treasury/chargebacks/answer-a-chargeback',
    label: 'Answer a chargeback',
    hint: 'Contest or accept, before the deadline.',
  },
  {
    path: 'treasury/chargebacks/add-evidence',
    label: 'Add evidence',
    hint: 'A delivery note, a message or a signature helps.',
  },
];

/** Disputes per hundred payments. */
@Component({
  selector: 'treasury-chargeback-ratio-page',
  imports: [
    ClaimRow,
    EmptyState,
    ErrorMessage,
    LoadingState,
    NumberPipe,
    PageHeading,
    PageLayout,
    PageLinks,
    Slot,
    Stat,
    StatGroup,
    TextPipe,
  ],
  templateUrl: './chargeback-ratio-page.html',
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
export class ChargebackRatioPage {
  private readonly store = inject(ChargebacksStore);

  protected readonly list = this.store.list(() => REQUEST);
  protected readonly counts = {
    open: this.store.count({ status: 'open' }),
    'waiting-for-seller': this.store.count({ status: 'waiting-for-seller' }),
    'waiting-for-buyer': this.store.count({ status: 'waiting-for-buyer' }),
    escalated: this.store.count({ status: 'escalated' }),
  };
  protected readonly states = STATES;
  protected readonly links = LINKS;

  constructor() {
    describePage(() => ({
      title: 'Chargeback ratio',
      description: 'Disputes per hundred payments.',
      isPrivate: true,
    }));
  }
}
