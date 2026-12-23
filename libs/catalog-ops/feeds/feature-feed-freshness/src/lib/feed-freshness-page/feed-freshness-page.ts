import { Component, computed, inject } from '@angular/core';
import { FeedsStore } from '@marketplace/catalog-ops/feeds/data-access';
import { ListRequest } from '@marketplace/core/api/util';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { NumberPipe, TextPipe } from '@marketplace/core/localization/ui';
import { PageLink, PageLinks } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { EmptyState } from '@marketplace/design-system/empty-state';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { Stat, StatGroup } from '@marketplace/design-system/stat';
import { SyncRunRow } from '@marketplace/entities/sync-run/ui';

const REQUEST: ListRequest = { pageSize: 6 };
const LINKS: readonly PageLink[] = [
  {
    path: 'catalog-ops/feeds',
    label: 'Product feeds',
    hint: 'Connected feeds and their last run.',
  },
  {
    path: 'catalog-ops/feeds/add-a-product-feed',
    label: 'Add a product feed',
    hint: 'Point us at data that updates itself.',
  },
  {
    path: 'catalog-ops/feeds/map-feed-fields',
    label: 'Map feed fields',
    hint: "Match the feed's names to product fields.",
  },
];

/** Which feeds are late. */
@Component({
  selector: 'catalog-ops-feed-freshness-page',
  imports: [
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
    SyncRunRow,
    TextPipe,
  ],
  templateUrl: './feed-freshness-page.html',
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
export class FeedFreshnessPage {
  private readonly store = inject(FeedsStore);

  protected readonly syncRuns = this.store.syncRuns(() => REQUEST);
  protected readonly total = computed(() =>
    this.syncRuns.hasValue() ? this.syncRuns.value().total : undefined,
  );

  protected readonly links = LINKS;

  constructor() {
    describePage(() => ({
      title: 'Feed freshness',
      description: 'Which feeds are late.',
      isPrivate: true,
    }));
  }
}
