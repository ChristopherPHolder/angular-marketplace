import { Component, computed, inject } from '@angular/core';
import { PriceFloorsStore } from '@marketplace/contract-pricing/price-floors/data-access';
import { ListRequest } from '@marketplace/core/api/util';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { NumberPipe, TextPipe } from '@marketplace/core/localization/ui';
import { PageLink, PageLinks } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { EmptyState } from '@marketplace/design-system/empty-state';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { Stat, StatGroup } from '@marketplace/design-system/stat';
import { ItemRow } from '@marketplace/entities/item/ui';

const REQUEST: ListRequest = { pageSize: 6 };
const LINKS: readonly PageLink[] = [
  {
    path: 'contract-pricing/price-floors',
    label: 'Price floors',
    hint: 'Floors by product and category.',
  },
  {
    path: 'contract-pricing/price-floors/set-a-price-floor',
    label: 'Set a price floor',
    hint: 'Protect the margin with a hard lower limit.',
  },
  {
    path: 'contract-pricing/price-floors/request-a-floor-exception',
    label: 'Request a floor exception',
    hint: 'Ask to go lower for one deal.',
  },
];

/** Products quoted or sold below their floor. */
@Component({
  selector: 'contract-pricing-floor-breaches-page',
  imports: [
    EmptyState,
    ErrorMessage,
    ItemRow,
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
  templateUrl: './floor-breaches-page.html',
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
export class FloorBreachesPage {
  private readonly store = inject(PriceFloorsStore);

  protected readonly items = this.store.items(() => REQUEST);
  protected readonly total = computed(() =>
    this.items.hasValue() ? this.items.value().total : undefined,
  );

  protected readonly links = LINKS;

  constructor() {
    describePage(() => ({
      title: 'Floor breaches',
      description: 'Products quoted or sold below their floor.',
      isPrivate: true,
    }));
  }
}
