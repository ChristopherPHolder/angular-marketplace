import { Component, inject } from '@angular/core';
import { PriceChangesStore } from '@marketplace/contract-pricing/price-changes/data-access';
import { ListRequest } from '@marketplace/core/api/util';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { NumberPipe, TextPipe } from '@marketplace/core/localization/ui';
import { PageLink, PageLinks } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { EmptyState } from '@marketplace/design-system/empty-state';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { Stat, StatGroup } from '@marketplace/design-system/stat';
import { PriceListRow } from '@marketplace/entities/price-list/ui';

const REQUEST: ListRequest = { pageSize: 6 };
const STATES = [
  { status: 'draft', label: 'Draft' },
  { status: 'active', label: 'In use' },
  { status: 'expired', label: 'Expired' },
] as const;
const LINKS: readonly PageLink[] = [
  {
    path: 'contract-pricing/price-changes',
    label: 'Planned price changes',
    hint: 'Changes waiting for their day.',
  },
  {
    path: 'contract-pricing/price-changes/schedule-a-price-change',
    label: 'Schedule a price change',
    hint: 'Raise or lower prices on a chosen day.',
  },
  {
    path: 'contract-pricing/price-changes/approve-a-price-change',
    label: 'Approve a price change',
    hint: 'Check the numbers before they reach customers.',
  },
];

/** What a planned change does to revenue and accounts. */
@Component({
  selector: 'contract-pricing-change-impact-page',
  imports: [
    EmptyState,
    ErrorMessage,
    LoadingState,
    NumberPipe,
    PageHeading,
    PageLayout,
    PageLinks,
    PriceListRow,
    Slot,
    Stat,
    StatGroup,
    TextPipe,
  ],
  templateUrl: './change-impact-page.html',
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
export class ChangeImpactPage {
  private readonly store = inject(PriceChangesStore);

  protected readonly list = this.store.list(() => REQUEST);
  protected readonly counts = {
    draft: this.store.count({ status: 'draft' }),
    active: this.store.count({ status: 'active' }),
    expired: this.store.count({ status: 'expired' }),
  };
  protected readonly states = STATES;
  protected readonly links = LINKS;

  constructor() {
    describePage(() => ({
      title: 'Change impact',
      description: 'What a planned change does to revenue and accounts.',
      isPrivate: true,
    }));
  }
}
