import { Component, computed, inject } from '@angular/core';
import { ListRequest } from '@marketplace/core/api/util';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { NumberPipe, TextPipe } from '@marketplace/core/localization/ui';
import { PageLink, PageLinks } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { EmptyState } from '@marketplace/design-system/empty-state';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { Stat, StatGroup } from '@marketplace/design-system/stat';
import { CoverRow } from '@marketplace/entities/cover/ui';
import { ProductsStore } from '@marketplace/insurance/products/data-access';

const REQUEST: ListRequest = { pageSize: 6 };
const LINKS: readonly PageLink[] = [
  {
    path: 'insurance/products',
    label: 'Cover products',
    hint: 'What buyers can add to a purchase.',
  },
  {
    path: 'insurance/products/design-a-cover-product',
    label: 'Design a cover product',
    hint: 'Cover one risk, and say it clearly.',
  },
  {
    path: 'insurance/products/set-exclusions',
    label: 'Set exclusions',
    hint: 'Say what is not covered, before it matters.',
  },
];

/** Sales, claims and margin per product. */
@Component({
  selector: 'insurance-product-performance-page',
  imports: [
    CoverRow,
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
  templateUrl: './product-performance-page.html',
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
export class ProductPerformancePage {
  private readonly store = inject(ProductsStore);

  protected readonly covers = this.store.covers(() => REQUEST);
  protected readonly total = computed(() =>
    this.covers.hasValue() ? this.covers.value().total : undefined,
  );

  protected readonly links = LINKS;

  constructor() {
    describePage(() => ({
      title: 'Product performance',
      description: 'Sales, claims and margin per product.',
      isPrivate: true,
    }));
  }
}
