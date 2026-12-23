import { Component, inject } from '@angular/core';
import { ListRequest } from '@marketplace/core/api/util';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { NumberPipe, TextPipe } from '@marketplace/core/localization/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { EmptyState } from '@marketplace/design-system/empty-state';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { Stat, StatGroup } from '@marketplace/design-system/stat';
import { HomeStore } from '@marketplace/developers/home/data-access';
import { AppRow } from '@marketplace/entities/app/ui';

const REQUEST: ListRequest = { pageSize: 6 };
const STATES = [
  { status: 'draft', label: 'Draft' },
  { status: 'review', label: 'In review' },
  { status: 'live', label: 'In the store' },
  { status: 'rejected', label: 'Sent back' },
] as const;

/** Your apps, your calls and your webhooks, and what failed today. */
@Component({
  selector: 'developers-developer-home-page',
  imports: [
    AppRow,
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
  templateUrl: './developer-home-page.html',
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
export class DeveloperHomePage {
  private readonly store = inject(HomeStore);

  protected readonly list = this.store.list(() => REQUEST);
  protected readonly counts = {
    draft: this.store.count({ status: 'draft' }),
    review: this.store.count({ status: 'review' }),
    live: this.store.count({ status: 'live' }),
    rejected: this.store.count({ status: 'rejected' }),
  };
  protected readonly states = STATES;

  constructor() {
    describePage(() => ({
      title: 'Developer home',
      description:
        'Your apps, your calls and your webhooks, and what failed today.',
      isPrivate: true,
    }));
  }
}
