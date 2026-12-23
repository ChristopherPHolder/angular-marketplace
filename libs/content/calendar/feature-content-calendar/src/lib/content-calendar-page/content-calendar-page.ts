import { Component, inject } from '@angular/core';
import { CalendarStore } from '@marketplace/content/calendar/data-access';
import { ListRequest } from '@marketplace/core/api/util';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { NumberPipe, TextPipe } from '@marketplace/core/localization/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { EmptyState } from '@marketplace/design-system/empty-state';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { Stat, StatGroup } from '@marketplace/design-system/stat';
import { ArticleRow } from '@marketplace/entities/article/ui';

const REQUEST: ListRequest = { pageSize: 6 };
const STATES = [
  { status: 'draft', label: 'Draft' },
  { status: 'scheduled', label: 'Scheduled' },
  { status: 'published', label: 'Online' },
  { status: 'archived', label: 'Archived' },
] as const;

/** What is planned, what is late, and what went out. */
@Component({
  selector: 'content-content-calendar-page',
  imports: [
    ArticleRow,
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
  templateUrl: './content-calendar-page.html',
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
    section {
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
export class ContentCalendarPage {
  private readonly store = inject(CalendarStore);

  protected readonly list = this.store.list(() => REQUEST);
  protected readonly counts = {
    draft: this.store.count({ status: 'draft' }),
    scheduled: this.store.count({ status: 'scheduled' }),
    published: this.store.count({ status: 'published' }),
    archived: this.store.count({ status: 'archived' }),
  };
  protected readonly states = STATES;

  constructor() {
    describePage(() => ({
      title: 'Content calendar',
      description: 'What is planned, what is late, and what went out.',
      isPrivate: true,
    }));
  }
}
