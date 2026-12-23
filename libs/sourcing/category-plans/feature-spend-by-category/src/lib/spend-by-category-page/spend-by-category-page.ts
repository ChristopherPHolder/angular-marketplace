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
import { CategoryRow } from '@marketplace/entities/category/ui';
import { CategoryPlansStore } from '@marketplace/sourcing/category-plans/data-access';

const REQUEST: ListRequest = { pageSize: 6 };
const STATES = [
  { status: 'visible', label: 'Visible' },
  { status: 'hidden', label: 'Hidden' },
] as const;
const LINKS: readonly PageLink[] = [
  {
    path: 'sourcing/category-plans',
    label: 'Category plans',
    hint: 'A plan for each category, and when it is due for review.',
  },
  {
    path: 'sourcing/category-plans/draft-a-category-plan',
    label: 'Draft a category plan',
    hint: 'Set the direction for one kind of spend.',
  },
  {
    path: 'sourcing/category-plans/review-a-category-plan',
    label: 'Review a category plan',
    hint: 'Check whether the plan still holds.',
  },
];

/** Where the money goes, and how concentrated it is. */
@Component({
  selector: 'sourcing-spend-by-category-page',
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
  templateUrl: './spend-by-category-page.html',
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
export class SpendByCategoryPage {
  private readonly store = inject(CategoryPlansStore);

  protected readonly list = this.store.list(() => REQUEST);
  protected readonly counts = {
    visible: this.store.count({ status: 'visible' }),
    hidden: this.store.count({ status: 'hidden' }),
  };
  protected readonly states = STATES;
  protected readonly links = LINKS;

  constructor() {
    describePage(() => ({
      title: 'Spend by category',
      description: 'Where the money goes, and how concentrated it is.',
      isPrivate: true,
    }));
  }
}
