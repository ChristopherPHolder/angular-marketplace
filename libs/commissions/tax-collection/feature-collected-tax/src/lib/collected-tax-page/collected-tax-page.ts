import { Component, inject } from '@angular/core';
import { TaxCollectionStore } from '@marketplace/commissions/tax-collection/data-access';
import { ListRequest } from '@marketplace/core/api/util';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { NumberPipe, TextPipe } from '@marketplace/core/localization/ui';
import { PageLink, PageLinks } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { EmptyState } from '@marketplace/design-system/empty-state';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { Stat, StatGroup } from '@marketplace/design-system/stat';
import { LedgerEntryRow } from '@marketplace/entities/ledger-entry/ui';

const REQUEST: ListRequest = { pageSize: 6 };
const STATES = [
  { status: 'draft', label: 'Draft' },
  { status: 'posted', label: 'Posted' },
  { status: 'cancelled', label: 'Cancelled' },
] as const;
const LINKS: readonly PageLink[] = [
  {
    path: 'commissions/tax-collection',
    label: 'Marketplace tax lines',
    hint: 'Every tax amount booked on sales.',
  },
  {
    path: 'commissions/tax-collection/set-a-tax-responsibility',
    label: 'Set a tax responsibility',
    hint: 'Say when we, and not the seller, must collect.',
  },
  {
    path: 'commissions/tax-collection/file-a-marketplace-return',
    label: 'File a marketplace return',
    hint: 'One return per country and period.',
  },
];

/** What is owed to which country. */
@Component({
  selector: 'commissions-collected-tax-page',
  imports: [
    EmptyState,
    ErrorMessage,
    LedgerEntryRow,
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
  templateUrl: './collected-tax-page.html',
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
export class CollectedTaxPage {
  private readonly store = inject(TaxCollectionStore);

  protected readonly list = this.store.list(() => REQUEST);
  protected readonly counts = {
    draft: this.store.count({ status: 'draft' }),
    posted: this.store.count({ status: 'posted' }),
    cancelled: this.store.count({ status: 'cancelled' }),
  };
  protected readonly states = STATES;
  protected readonly links = LINKS;

  constructor() {
    describePage(() => ({
      title: 'Collected tax',
      description: 'What is owed to which country.',
      isPrivate: true,
    }));
  }
}
