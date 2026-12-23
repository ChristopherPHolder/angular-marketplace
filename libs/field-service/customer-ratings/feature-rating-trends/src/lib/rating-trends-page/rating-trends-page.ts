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
import { CustomerRatingsStore } from '@marketplace/field-service/customer-ratings/data-access';

const REQUEST: ListRequest = { pageSize: 6 };
const STATES = [
  { status: 'pending', label: 'In review' },
  { status: 'published', label: 'Published' },
  { status: 'hidden', label: 'Hidden' },
  { status: 'rejected', label: 'Rejected' },
] as const;
const LINKS: readonly PageLink[] = [
  {
    path: 'field-service/customer-ratings',
    label: 'Visit ratings',
    hint: 'Ratings of visits.',
  },
  {
    path: 'field-service/customer-ratings/rate-a-visit',
    label: 'Rate a visit',
    hint: 'Say how the technician did.',
  },
  {
    path: 'field-service/customer-ratings/answer-a-rating',
    label: 'Answer a rating',
    hint: 'Reply calmly, and offer a way to put it right.',
  },
];

/** Whether visits are getting better. */
@Component({
  selector: 'field-service-rating-trends-page',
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
  templateUrl: './rating-trends-page.html',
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
export class RatingTrendsPage {
  private readonly store = inject(CustomerRatingsStore);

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
      title: 'Rating trends',
      description: 'Whether visits are getting better.',
      isPrivate: true,
    }));
  }
}
