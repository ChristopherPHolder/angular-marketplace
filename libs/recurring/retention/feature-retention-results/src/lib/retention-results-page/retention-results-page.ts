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
import { SegmentRow } from '@marketplace/entities/segment/ui';
import { RetentionStore } from '@marketplace/recurring/retention/data-access';

const REQUEST: ListRequest = { pageSize: 6 };
const LINKS: readonly PageLink[] = [
  {
    path: 'recurring/retention',
    label: 'Cancellation requests',
    hint: 'People who asked to stop.',
  },
  {
    path: 'recurring/retention/build-a-save-offer',
    label: 'Build a save offer',
    hint: 'Make something better than leaving.',
  },
  {
    path: 'recurring/retention/record-why-they-left',
    label: 'Record why they left',
    hint: 'Note the real reason while it is known.',
  },
];

/** Which offers keep people, and which do not. */
@Component({
  selector: 'recurring-retention-results-page',
  imports: [
    EmptyState,
    ErrorMessage,
    LoadingState,
    NumberPipe,
    PageHeading,
    PageLayout,
    PageLinks,
    SegmentRow,
    Slot,
    Stat,
    StatGroup,
    TextPipe,
  ],
  templateUrl: './retention-results-page.html',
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
export class RetentionResultsPage {
  private readonly store = inject(RetentionStore);

  protected readonly segments = this.store.segments(() => REQUEST);
  protected readonly total = computed(() =>
    this.segments.hasValue() ? this.segments.value().total : undefined,
  );

  protected readonly links = LINKS;

  constructor() {
    describePage(() => ({
      title: 'Retention results',
      description: 'Which offers keep people, and which do not.',
      isPrivate: true,
    }));
  }
}
