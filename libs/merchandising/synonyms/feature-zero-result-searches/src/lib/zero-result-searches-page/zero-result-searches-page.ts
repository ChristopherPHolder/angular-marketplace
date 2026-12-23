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
import { MetricRow } from '@marketplace/entities/metric/ui';
import { SynonymsStore } from '@marketplace/merchandising/synonyms/data-access';

const REQUEST: ListRequest = { pageSize: 6 };
const LINKS: readonly PageLink[] = [
  {
    path: 'merchandising/synonyms',
    label: 'Synonym groups',
    hint: 'Words we treat as one when somebody searches.',
  },
  {
    path: 'merchandising/synonyms/add-synonyms',
    label: 'Add synonyms',
    hint: 'Tell the search that a sofa and a couch are one thing.',
  },
  {
    path: 'merchandising/synonyms/redirect-a-search-term',
    label: 'Redirect a search term',
    hint: 'Send a word straight to a page instead of a list.',
  },
];

/** What people typed and got nothing for. */
@Component({
  selector: 'merchandising-zero-result-searches-page',
  imports: [
    EmptyState,
    ErrorMessage,
    LoadingState,
    MetricRow,
    NumberPipe,
    PageHeading,
    PageLayout,
    PageLinks,
    Slot,
    Stat,
    StatGroup,
    TextPipe,
  ],
  templateUrl: './zero-result-searches-page.html',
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
export class ZeroResultSearchesPage {
  private readonly store = inject(SynonymsStore);

  protected readonly metrics = this.store.metrics(() => REQUEST);
  protected readonly total = computed(() =>
    this.metrics.hasValue() ? this.metrics.value().total : undefined,
  );

  protected readonly links = LINKS;

  constructor() {
    describePage(() => ({
      title: 'Zero result searches',
      description: 'What people typed and got nothing for.',
      isPrivate: true,
    }));
  }
}
