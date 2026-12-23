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
import { BuyerIntakeStore } from '@marketplace/procurement/buyer-intake/data-access';

const REQUEST: ListRequest = { pageSize: 6 };
const STATES = [
  { status: 'draft', label: 'Draft' },
  { status: 'waiting', label: 'To approve' },
  { status: 'approved', label: 'Approved' },
  { status: 'rejected', label: 'Declined' },
] as const;
const LINKS: readonly PageLink[] = [
  {
    path: 'procurement/buyer-intake',
    label: 'Intake requests',
    hint: 'New wishes waiting to be sorted and handled.',
  },
  {
    path: 'procurement/buyer-intake/new-intake-request',
    label: 'New intake request',
    hint: 'For anything that needs advice, a contract or a new supplier.',
  },
  {
    path: 'procurement/buyer-intake/route-an-intake-request',
    label: 'Route an intake request',
    hint: 'Pick who is best placed to handle it.',
  },
];

/** How long requests take from asking to answer. */
@Component({
  selector: 'procurement-intake-turnaround-page',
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
  templateUrl: './intake-turnaround-page.html',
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
export class IntakeTurnaroundPage {
  private readonly store = inject(BuyerIntakeStore);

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
      title: 'Intake turnaround',
      description: 'How long requests take from asking to answer.',
      isPrivate: true,
    }));
  }
}
