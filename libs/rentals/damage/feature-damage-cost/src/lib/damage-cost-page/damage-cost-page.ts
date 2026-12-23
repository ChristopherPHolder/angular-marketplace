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
import { DamageStore } from '@marketplace/rentals/damage/data-access';

const REQUEST: ListRequest = { pageSize: 6 };
const STATES = [
  { status: 'open', label: 'Open' },
  { status: 'waiting-for-seller', label: 'Waiting for the seller' },
  { status: 'waiting-for-buyer', label: 'Waiting for the buyer' },
  { status: 'escalated', label: 'We are looking into it' },
] as const;
const LINKS: readonly PageLink[] = [
  {
    path: 'rentals/damage',
    label: 'Damage reports',
    hint: 'Every report of damage, open ones first.',
  },
  {
    path: 'rentals/damage/report-damage',
    label: 'Report damage',
    hint: 'Describe what broke, with pictures if you have them.',
  },
  {
    path: 'rentals/damage/charge-for-damage',
    label: 'Charge for damage',
    hint: 'Bill the renter for what insurance does not cover.',
  },
];

/** What damage costs, by asset and by month. */
@Component({
  selector: 'rentals-damage-cost-page',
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
  templateUrl: './damage-cost-page.html',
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
export class DamageCostPage {
  private readonly store = inject(DamageStore);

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
      title: 'Damage cost',
      description: 'What damage costs, by asset and by month.',
      isPrivate: true,
    }));
  }
}
