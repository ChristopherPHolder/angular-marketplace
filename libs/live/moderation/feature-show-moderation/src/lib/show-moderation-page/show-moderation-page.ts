import { Component, inject } from '@angular/core';
import { ListRequest } from '@marketplace/core/api/util';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { NumberPipe, TextPipe } from '@marketplace/core/localization/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { EmptyState } from '@marketplace/design-system/empty-state';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { Stat, StatGroup } from '@marketplace/design-system/stat';
import { AbuseReportRow } from '@marketplace/entities/abuse-report/ui';
import { ModerationStore } from '@marketplace/live/moderation/data-access';

const REQUEST: ListRequest = { pageSize: 6 };
const STATES = [
  { status: 'open', label: 'Open' },
  { status: 'investigating', label: 'Being looked at' },
  { status: 'action-taken', label: 'Acted on' },
  { status: 'dismissed', label: 'Nothing found' },
] as const;

/** Reports from the chat, and what was done about them. */
@Component({
  selector: 'live-show-moderation-page',
  imports: [
    AbuseReportRow,
    EmptyState,
    ErrorMessage,
    LoadingState,
    NumberPipe,
    PageHeading,
    PageLayout,
    Slot,
    Stat,
    StatGroup,
    TextPipe,
  ],
  templateUrl: './show-moderation-page.html',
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
  `,
})
export class ShowModerationPage {
  private readonly store = inject(ModerationStore);

  protected readonly list = this.store.list(() => REQUEST);
  protected readonly counts = {
    open: this.store.count({ status: 'open' }),
    investigating: this.store.count({ status: 'investigating' }),
    'action-taken': this.store.count({ status: 'action-taken' }),
    dismissed: this.store.count({ status: 'dismissed' }),
  };
  protected readonly states = STATES;

  constructor() {
    describePage(() => ({
      title: 'Show moderation',
      description: 'Reports from the chat, and what was done about them.',
      isPrivate: true,
    }));
  }
}
