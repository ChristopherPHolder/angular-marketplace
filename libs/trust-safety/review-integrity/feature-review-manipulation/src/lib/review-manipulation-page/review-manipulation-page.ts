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
import { ReviewRow } from '@marketplace/entities/review/ui';
import { ReviewIntegrityStore } from '@marketplace/trust-safety/review-integrity/data-access';

const REQUEST: ListRequest = { pageSize: 6 };
const STATES = [
  { status: 'pending', label: 'In review' },
  { status: 'published', label: 'Published' },
  { status: 'hidden', label: 'Hidden' },
  { status: 'rejected', label: 'Rejected' },
] as const;
const LINKS: readonly PageLink[] = [
  {
    path: 'trust-safety/review-integrity',
    label: 'Suspect reviews',
    hint: 'Reviews flagged for bursts, rewards or odd authors.',
  },
  {
    path: 'trust-safety/review-integrity/remove-a-review',
    label: 'Remove a review',
    hint: 'Take down only what breaks the rules, not what hurts.',
  },
  {
    path: 'trust-safety/review-integrity/explain-a-removal',
    label: 'Explain a removal',
    hint: 'Say which rule applied and show the facts.',
  },
];

/** Where ratings move faster than sales can explain. */
@Component({
  selector: 'trust-safety-review-manipulation-page',
  imports: [
    EmptyState,
    ErrorMessage,
    LoadingState,
    NumberPipe,
    PageHeading,
    PageLayout,
    PageLinks,
    ReviewRow,
    Slot,
    Stat,
    StatGroup,
    TextPipe,
  ],
  templateUrl: './review-manipulation-page.html',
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
export class ReviewManipulationPage {
  private readonly store = inject(ReviewIntegrityStore);

  protected readonly list = this.store.list(() => REQUEST);
  protected readonly counts = {
    pending: this.store.count({ status: 'pending' }),
    published: this.store.count({ status: 'published' }),
    hidden: this.store.count({ status: 'hidden' }),
    rejected: this.store.count({ status: 'rejected' }),
  };
  protected readonly states = STATES;
  protected readonly links = LINKS;

  constructor() {
    describePage(() => ({
      title: 'Review manipulation',
      description: 'Where ratings move faster than sales can explain.',
      isPrivate: true,
    }));
  }
}
