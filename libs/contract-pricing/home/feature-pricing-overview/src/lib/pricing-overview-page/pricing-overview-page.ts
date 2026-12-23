import { Component, computed, inject } from '@angular/core';
import { HomeStore } from '@marketplace/contract-pricing/home/data-access';
import { ListRequest } from '@marketplace/core/api/util';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { NumberPipe, TextPipe } from '@marketplace/core/localization/ui';
import { PageLink, PageLinks } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { EmptyState } from '@marketplace/design-system/empty-state';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { Stat, StatGroup } from '@marketplace/design-system/stat';
import { ContractRow } from '@marketplace/entities/contract/ui';

const REQUEST: ListRequest = { pageSize: 6 };
const LINKS: readonly PageLink[] = [
  {
    path: 'contract-pricing/home',
    label: 'Price lists',
    hint: 'Every list, who it applies to and when it is valid.',
  },
  {
    path: 'contract-pricing/home/create-a-price-list',
    label: 'Create a price list',
    hint: 'Start a new set of prices for some buyers.',
  },
  {
    path: 'contract-pricing/home/copy-a-price-list',
    label: 'Copy a price list',
    hint: 'Start from a list that already works.',
  },
];

/** Lists going live, running out and contracts behind them. */
@Component({
  selector: 'contract-pricing-pricing-overview-page',
  imports: [
    ContractRow,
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
  templateUrl: './pricing-overview-page.html',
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
export class PricingOverviewPage {
  private readonly store = inject(HomeStore);

  protected readonly contracts = this.store.contracts(() => REQUEST);
  protected readonly total = computed(() =>
    this.contracts.hasValue() ? this.contracts.value().total : undefined,
  );

  protected readonly links = LINKS;

  constructor() {
    describePage(() => ({
      title: 'Pricing overview',
      description: 'Lists going live, running out and contracts behind them.',
      isPrivate: true,
    }));
  }
}
