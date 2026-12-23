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
import { AbuseReportRow } from '@marketplace/entities/abuse-report/ui';
import { NoticesStore } from '@marketplace/trust-safety/notices/data-access';

const REQUEST: ListRequest = { pageSize: 6 };
const STATES = [
  { status: 'open', label: 'Open' },
  { status: 'investigating', label: 'Being looked at' },
  { status: 'action-taken', label: 'Acted on' },
  { status: 'dismissed', label: 'Nothing found' },
] as const;
const LINKS: readonly PageLink[] = [
  {
    path: 'trust-safety/notices',
    label: 'Legal notices',
    hint: 'Notices received, with the time left to answer.',
  },
  {
    path: 'trust-safety/notices/submit-a-legal-notice',
    label: 'Submit a legal notice',
    hint: 'Tell us what you believe is illegal, and why.',
  },
  {
    path: 'trust-safety/notices/answer-a-notifier',
    label: 'Answer a notifier',
    hint: 'Explain what we decided and how to object.',
  },
];

/** How many notices arrive, from whom and how they end. */
@Component({
  selector: 'trust-safety-notice-volume-page',
  imports: [
    AbuseReportRow,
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
  templateUrl: './notice-volume-page.html',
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
export class NoticeVolumePage {
  private readonly store = inject(NoticesStore);

  protected readonly list = this.store.list(() => REQUEST);
  protected readonly counts = {
    open: this.store.count({ status: 'open' }),
    investigating: this.store.count({ status: 'investigating' }),
    'action-taken': this.store.count({ status: 'action-taken' }),
    dismissed: this.store.count({ status: 'dismissed' }),
  };
  protected readonly states = STATES;
  protected readonly links = LINKS;

  constructor() {
    describePage(() => ({
      title: 'Notice volume',
      description: 'How many notices arrive, from whom and how they end.',
      isPrivate: true,
    }));
  }
}
