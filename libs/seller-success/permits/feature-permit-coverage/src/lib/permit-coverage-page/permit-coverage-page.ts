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
import { CategoryRow } from '@marketplace/entities/category/ui';
import { PermitsStore } from '@marketplace/seller-success/permits/data-access';

const REQUEST: ListRequest = { pageSize: 6 };
const LINKS: readonly PageLink[] = [
  {
    path: 'seller-success/permits',
    label: 'Category permits',
    hint: 'Permits you hold and their expiry.',
  },
  {
    path: 'seller-success/permits/apply-to-sell-a-category',
    label: 'Apply to sell a category',
    hint: 'Some goods need permission first.',
  },
];

/** Categories open to you and those still locked. */
@Component({
  selector: 'seller-success-permit-coverage-page',
  imports: [
    CategoryRow,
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
  templateUrl: './permit-coverage-page.html',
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
export class PermitCoveragePage {
  private readonly store = inject(PermitsStore);

  protected readonly categories = this.store.categories(() => REQUEST);
  protected readonly total = computed(() =>
    this.categories.hasValue() ? this.categories.value().total : undefined,
  );

  protected readonly links = LINKS;

  constructor() {
    describePage(() => ({
      title: 'Permit coverage',
      description: 'Categories open to you and those still locked.',
      isPrivate: true,
    }));
  }
}
