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
import { SupplierPriceRow } from '@marketplace/entities/supplier-price/ui';
import { SupplierPricesStore } from '@marketplace/purchasing/supplier-prices/data-access';

const REQUEST: ListRequest = { pageSize: 6 };
const STATES = [
  { status: 'asked', label: 'Asked for' },
  { status: 'offered', label: 'Offered' },
  { status: 'agreed', label: 'Agreed' },
  { status: 'ended', label: 'No longer valid' },
] as const;
const LINKS: readonly PageLink[] = [
  {
    path: 'purchasing/supplier-prices',
    label: 'Supplier prices',
    hint: 'Every offer, with minimum amounts and delivery times.',
  },
];

/** Price, delivery time and reliability next to each other. */
@Component({
  selector: 'purchasing-compare-suppliers-page',
  imports: [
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
    SupplierPriceRow,
    TextPipe,
  ],
  templateUrl: './compare-suppliers-page.html',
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
export class CompareSuppliersPage {
  private readonly store = inject(SupplierPricesStore);

  protected readonly list = this.store.list(() => REQUEST);
  protected readonly counts = {
    asked: this.store.count({ status: 'asked' }),
    offered: this.store.count({ status: 'offered' }),
    agreed: this.store.count({ status: 'agreed' }),
    ended: this.store.count({ status: 'ended' }),
  };
  protected readonly states = STATES;
  protected readonly links = LINKS;

  constructor() {
    describePage(() => ({
      title: 'Compare suppliers',
      description: 'Price, delivery time and reliability next to each other.',
      isPrivate: true,
    }));
  }
}
