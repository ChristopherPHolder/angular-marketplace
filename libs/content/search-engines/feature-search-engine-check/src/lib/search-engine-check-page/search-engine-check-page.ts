import { Component, inject } from '@angular/core';
import { SearchEnginesStore } from '@marketplace/content/search-engines/data-access';
import { ListRequest } from '@marketplace/core/api/util';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { NumberPipe, TextPipe } from '@marketplace/core/localization/ui';
import { PageLink, PageLinks } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { EmptyState } from '@marketplace/design-system/empty-state';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { Stat, StatGroup } from '@marketplace/design-system/stat';
import { ArticleRow } from '@marketplace/entities/article/ui';

const REQUEST: ListRequest = { pageSize: 6 };
const STATES = [
  { status: 'draft', label: 'Draft' },
  { status: 'scheduled', label: 'Scheduled' },
  { status: 'published', label: 'Online' },
  { status: 'archived', label: 'Archived' },
] as const;
const LINKS: readonly PageLink[] = [
  {
    path: 'content/search-engines/page-titles',
    label: 'Page titles',
    hint: 'What search engines show for each page.',
  },
  {
    path: 'content/search-engines/redirects',
    label: 'Redirects',
    hint: 'Where old addresses lead now, so no link is lost.',
  },
];

/** Which texts search engines can read well, and which they can't. */
@Component({
  selector: 'content-search-engine-check-page',
  imports: [
    ArticleRow,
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
  templateUrl: './search-engine-check-page.html',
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
export class SearchEngineCheckPage {
  private readonly store = inject(SearchEnginesStore);

  protected readonly list = this.store.list(() => REQUEST);
  protected readonly counts = {
    draft: this.store.count({ status: 'draft' }),
    scheduled: this.store.count({ status: 'scheduled' }),
    published: this.store.count({ status: 'published' }),
    archived: this.store.count({ status: 'archived' }),
  };
  protected readonly states = STATES;
  protected readonly links = LINKS;

  constructor() {
    describePage(() => ({
      title: 'Search engine check',
      description:
        'Which texts search engines can read well, and which they can’t.',
      isPrivate: true,
    }));
  }
}
