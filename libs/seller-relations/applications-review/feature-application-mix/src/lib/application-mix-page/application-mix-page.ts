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
import { FormRow } from '@marketplace/entities/form/ui';
import { ApplicationsReviewStore } from '@marketplace/seller-relations/applications-review/data-access';

const REQUEST: ListRequest = { pageSize: 6 };
const STATES = [
  { status: 'draft', label: 'Draft' },
  { status: 'open', label: 'Open' },
  { status: 'closed', label: 'Closed' },
  { status: 'archived', label: 'Archived' },
] as const;
const LINKS: readonly PageLink[] = [
  {
    path: 'seller-relations/applications-review',
    label: 'Seller applications',
    hint: 'Application forms and the answers waiting on each.',
  },
  {
    path: 'seller-relations/applications-review/decide-an-application',
    label: 'Decide an application',
    hint: 'Accept, decline or ask again, always with a reason.',
  },
  {
    path: 'seller-relations/applications-review/design-the-application',
    label: 'Design the application',
    hint: 'Ask only what you will use.',
  },
];

/** Who applies, from where and for which categories. */
@Component({
  selector: 'seller-relations-application-mix-page',
  imports: [
    EmptyState,
    ErrorMessage,
    FormRow,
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
  templateUrl: './application-mix-page.html',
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
export class ApplicationMixPage {
  private readonly store = inject(ApplicationsReviewStore);

  protected readonly list = this.store.list(() => REQUEST);
  protected readonly counts = {
    draft: this.store.count({ status: 'draft' }),
    open: this.store.count({ status: 'open' }),
    closed: this.store.count({ status: 'closed' }),
    archived: this.store.count({ status: 'archived' }),
  };
  protected readonly states = STATES;
  protected readonly links = LINKS;

  constructor() {
    describePage(() => ({
      title: 'Application mix',
      description: 'Who applies, from where and for which categories.',
      isPrivate: true,
    }));
  }
}
