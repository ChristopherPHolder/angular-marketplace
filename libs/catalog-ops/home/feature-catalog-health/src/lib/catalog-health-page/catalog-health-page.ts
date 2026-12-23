import { Component, computed, inject } from '@angular/core';
import { HomeStore } from '@marketplace/catalog-ops/home/data-access';
import { ListRequest } from '@marketplace/core/api/util';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { NumberPipe, TextPipe } from '@marketplace/core/localization/ui';
import { PageLink, PageLinks } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { EmptyState } from '@marketplace/design-system/empty-state';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { Stat, StatGroup } from '@marketplace/design-system/stat';
import { ListingRow } from '@marketplace/entities/listing/ui';

const REQUEST: ListRequest = { pageSize: 6 };
const LINKS: readonly PageLink[] = [
  {
    path: 'catalog-ops/home',
    label: 'Catalog batches',
    hint: 'Uploads and their results.',
  },
  {
    path: 'catalog-ops/home/upload-products',
    label: 'Upload products',
    hint: 'Add many products from one file.',
  },
  {
    path: 'catalog-ops/home/retry-a-batch',
    label: 'Retry a batch',
    hint: 'Run the rejected rows again after a fix.',
  },
];

/** Products live, incomplete and failing. */
@Component({
  selector: 'catalog-ops-catalog-health-page',
  imports: [
    EmptyState,
    ErrorMessage,
    ListingRow,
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
  templateUrl: './catalog-health-page.html',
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
export class CatalogHealthPage {
  private readonly store = inject(HomeStore);

  protected readonly listings = this.store.listings(() => REQUEST);
  protected readonly total = computed(() =>
    this.listings.hasValue() ? this.listings.value().total : undefined,
  );

  protected readonly links = LINKS;

  constructor() {
    describePage(() => ({
      title: 'Catalog health',
      description: 'Products live, incomplete and failing.',
      isPrivate: true,
    }));
  }
}
