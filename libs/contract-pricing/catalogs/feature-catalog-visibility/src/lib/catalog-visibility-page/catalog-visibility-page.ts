import { Component, computed, inject } from '@angular/core';
import { CatalogsStore } from '@marketplace/contract-pricing/catalogs/data-access';
import { ListRequest } from '@marketplace/core/api/util';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { NumberPipe, TextPipe } from '@marketplace/core/localization/ui';
import { PageLink, PageLinks } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { EmptyState } from '@marketplace/design-system/empty-state';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { Stat, StatGroup } from '@marketplace/design-system/stat';
import { CompanyRow } from '@marketplace/entities/company/ui';

const REQUEST: ListRequest = { pageSize: 6 };
const LINKS: readonly PageLink[] = [
  {
    path: 'contract-pricing/catalogs',
    label: 'Assigned catalogs',
    hint: 'Catalogs and the accounts that get them.',
  },
  {
    path: 'contract-pricing/catalogs/build-an-assigned-catalog',
    label: 'Build an assigned catalog',
    hint: 'Pick what a group of accounts may buy.',
  },
  {
    path: 'contract-pricing/catalogs/assign-a-catalog-to-accounts',
    label: 'Assign a catalog to accounts',
    hint: 'Give accounts their range of products.',
  },
];

/** Which accounts see what, and who has none. */
@Component({
  selector: 'contract-pricing-catalog-visibility-page',
  imports: [
    CompanyRow,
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
  templateUrl: './catalog-visibility-page.html',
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
export class CatalogVisibilityPage {
  private readonly store = inject(CatalogsStore);

  protected readonly companies = this.store.companies(() => REQUEST);
  protected readonly total = computed(() =>
    this.companies.hasValue() ? this.companies.value().total : undefined,
  );

  protected readonly links = LINKS;

  constructor() {
    describePage(() => ({
      title: 'Catalog visibility',
      description: 'Which accounts see what, and who has none.',
      isPrivate: true,
    }));
  }
}
