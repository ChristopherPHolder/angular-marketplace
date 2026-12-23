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
import { ReportRow } from '@marketplace/entities/report/ui';
import { AccessReviewsStore } from '@marketplace/identity/access-reviews/data-access';

const REQUEST: ListRequest = { pageSize: 6 };
const STATES = [
  { status: 'draft', label: 'Draft' },
  { status: 'published', label: 'Published' },
  { status: 'archived', label: 'Archived' },
] as const;
const LINKS: readonly PageLink[] = [
  {
    path: 'identity/access-reviews',
    label: 'Review campaigns',
    hint: 'Reviews running and finished.',
  },
  {
    path: 'identity/access-reviews/start-an-access-review',
    label: 'Start an access review',
    hint: 'Ask owners to confirm or remove every right.',
  },
  {
    path: 'identity/access-reviews/revoke-in-a-review',
    label: 'Revoke in a review',
    hint: 'Take away what nobody can justify.',
  },
];

/** Who has reviewed and who is late. */
@Component({
  selector: 'identity-certification-progress-page',
  imports: [
    EmptyState,
    ErrorMessage,
    LoadingState,
    NumberPipe,
    PageHeading,
    PageLayout,
    PageLinks,
    ReportRow,
    Slot,
    Stat,
    StatGroup,
    TextPipe,
  ],
  templateUrl: './certification-progress-page.html',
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
export class CertificationProgressPage {
  private readonly store = inject(AccessReviewsStore);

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
      title: 'Certification progress',
      description: 'Who has reviewed and who is late.',
      isPrivate: true,
    }));
  }
}
