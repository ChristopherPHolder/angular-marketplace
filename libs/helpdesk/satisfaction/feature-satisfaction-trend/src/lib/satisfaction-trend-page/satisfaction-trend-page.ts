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
import { SatisfactionStore } from '@marketplace/helpdesk/satisfaction/data-access';

const REQUEST: ListRequest = { pageSize: 6 };
const STATES = [
  { status: 'draft', label: 'Draft' },
  { status: 'open', label: 'Open' },
  { status: 'closed', label: 'Closed' },
  { status: 'archived', label: 'Archived' },
] as const;
const LINKS: readonly PageLink[] = [
  {
    path: 'helpdesk/satisfaction',
    label: 'Survey answers',
    hint: 'Surveys and the answers they gathered.',
  },
  {
    path: 'helpdesk/satisfaction/design-a-satisfaction-survey',
    label: 'Design a satisfaction survey',
    hint: 'Ask a few short questions after a ticket is solved.',
  },
  {
    path: 'helpdesk/satisfaction/follow-up-a-bad-score',
    label: 'Follow up a bad score',
    hint: 'Call or write when somebody left unhappy.',
  },
];

/** Whether people are happier than last month. */
@Component({
  selector: 'helpdesk-satisfaction-trend-page',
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
  templateUrl: './satisfaction-trend-page.html',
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
export class SatisfactionTrendPage {
  private readonly store = inject(SatisfactionStore);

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
      title: 'Satisfaction trend',
      description: 'Whether people are happier than last month.',
      isPrivate: true,
    }));
  }
}
