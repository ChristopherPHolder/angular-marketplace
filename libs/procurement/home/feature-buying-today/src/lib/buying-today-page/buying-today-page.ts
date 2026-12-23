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
import { RequisitionRow } from '@marketplace/entities/requisition/ui';
import { HomeStore } from '@marketplace/procurement/home/data-access';

const REQUEST: ListRequest = { pageSize: 6 };
const STATES = [
  { status: 'draft', label: 'Draft' },
  { status: 'waiting', label: 'To approve' },
  { status: 'approved', label: 'Approved' },
  { status: 'rejected', label: 'Declined' },
] as const;
const LINKS: readonly PageLink[] = [
  {
    path: 'procurement/home',
    label: 'My buying',
    hint: 'Your requests and orders, and what each one is waiting for.',
  },
  {
    path: 'procurement/home/start-a-purchase',
    label: 'Start a purchase',
    hint: 'Say what you need. The rules of your company decide who looks at it.',
  },
  {
    path: 'procurement/home/hand-over-my-tasks',
    label: 'Hand over my tasks',
    hint: 'Going away? Somebody else takes over until you are back.',
  },
];

/** Requests and orders that moved since this morning. */
@Component({
  selector: 'procurement-buying-today-page',
  imports: [
    EmptyState,
    ErrorMessage,
    LoadingState,
    NumberPipe,
    PageHeading,
    PageLayout,
    PageLinks,
    RequisitionRow,
    Slot,
    Stat,
    StatGroup,
    TextPipe,
  ],
  templateUrl: './buying-today-page.html',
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
export class BuyingTodayPage {
  private readonly store = inject(HomeStore);

  protected readonly list = this.store.list(() => REQUEST);
  protected readonly counts = {
    draft: this.store.count({ status: 'draft' }),
    waiting: this.store.count({ status: 'waiting' }),
    approved: this.store.count({ status: 'approved' }),
    rejected: this.store.count({ status: 'rejected' }),
  };
  protected readonly states = STATES;
  protected readonly links = LINKS;

  constructor() {
    describePage(() => ({
      title: 'Buying today',
      description: 'Requests and orders that moved since this morning.',
      isPrivate: true,
    }));
  }
}
