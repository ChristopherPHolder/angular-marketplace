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
import { CatalogRow } from '@marketplace/entities/catalog/ui';
import { GuidedBuyingStore } from '@marketplace/procurement/guided-buying/data-access';

const REQUEST: ListRequest = { pageSize: 6 };
const STATES = [
  { status: 'draft', label: 'Draft' },
  { status: 'published', label: 'Published' },
  { status: 'archived', label: 'Archived' },
] as const;
const LINKS: readonly PageLink[] = [
  {
    path: 'procurement/guided-buying',
    label: 'Buying guides',
    hint: 'Where to buy the usual things, and what to avoid.',
  },
  {
    path: 'procurement/guided-buying/ask-for-something-new',
    label: 'Ask for something new',
    hint: 'Nothing in the catalogs fits? Describe what you are after.',
  },
  {
    path: 'procurement/guided-buying/suggest-a-guide',
    label: 'Suggest a guide',
    hint: 'Which topic keeps coming up without a clear answer?',
  },
];

/** Catalogs and listings we prefer, side by side. */
@Component({
  selector: 'procurement-where-to-buy-it-page',
  imports: [
    CatalogRow,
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
  templateUrl: './where-to-buy-it-page.html',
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
export class WhereToBuyItPage {
  private readonly store = inject(GuidedBuyingStore);

  protected readonly list = this.store.list(() => REQUEST);
  protected readonly counts = {
    draft: this.store.count({ status: 'draft' }),
    published: this.store.count({ status: 'published' }),
    archived: this.store.count({ status: 'archived' }),
  };
  protected readonly states = STATES;
  protected readonly links = LINKS;

  constructor() {
    describePage(() => ({
      title: 'Where to buy it',
      description: 'Catalogs and listings we prefer, side by side.',
      isPrivate: true,
    }));
  }
}
