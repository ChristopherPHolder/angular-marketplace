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
import { ListingQualityStore } from '@marketplace/seller-success/listing-quality/data-access';

const REQUEST: ListRequest = { pageSize: 6 };
const LINKS: readonly PageLink[] = [
  {
    path: 'seller-success/listing-quality',
    label: 'Listings to improve',
    hint: 'Listings that could do better, worst first.',
  },
  {
    path: 'seller-success/listing-quality/rewrite-titles-in-bulk',
    label: 'Rewrite titles in bulk',
    hint: 'Apply one pattern to many titles.',
  },
];

/** How good your listings are, over time. */
@Component({
  selector: 'seller-success-quality-score-page',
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
  templateUrl: './quality-score-page.html',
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
export class QualityScorePage {
  private readonly store = inject(ListingQualityStore);

  protected readonly metrics = this.store.metrics(() => REQUEST);
  protected readonly total = computed(() =>
    this.metrics.hasValue() ? this.metrics.value().total : undefined,
  );

  protected readonly links = LINKS;

  constructor() {
    describePage(() => ({
      title: 'Quality score',
      description: 'How good your listings are, over time.',
      isPrivate: true,
    }));
  }
}
