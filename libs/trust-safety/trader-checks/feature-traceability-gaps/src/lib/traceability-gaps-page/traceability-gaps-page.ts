import { Component, inject } from '@angular/core';
import { ListRequest } from '@marketplace/core/api/util';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import {
  Arrangement,
  Each,
  PageHeading,
  PageLayout,
  Slot,
} from '@marketplace/core/layout/ui';
import { NumberPipe, TextPipe } from '@marketplace/core/localization/ui';
import { PageLink, PageLinks } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { EmptyState } from '@marketplace/design-system/empty-state';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { Stat, StatGroup } from '@marketplace/design-system/stat';
import { SellerCard } from '@marketplace/entities/seller/ui';
import { TraderChecksStore } from '@marketplace/trust-safety/trader-checks/data-access';

const REQUEST: ListRequest = { pageSize: 6 };
const STATES = [
  { status: 'pending', label: 'Waiting for approval' },
  { status: 'active', label: 'Active' },
  { status: 'away', label: 'Away' },
  { status: 'blocked', label: 'Blocked' },
] as const;
const LINKS: readonly PageLink[] = [
  {
    path: 'trust-safety/trader-checks',
    label: 'Trader records',
    hint: 'Professional sellers and what is still missing about them.',
  },
  {
    path: 'trust-safety/trader-checks/request-trader-details',
    label: 'Request trader details',
    hint: 'The law wants these details before someone trades.',
  },
  {
    path: 'trust-safety/trader-checks/suspend-a-trader',
    label: 'Suspend a trader',
    hint: 'Stop sales when required details stay missing.',
  },
];

/** How many traders lack which proof. */
@Component({
  selector: 'trust-safety-traceability-gaps-page',
  imports: [
    Arrangement,
    Each,
    EmptyState,
    ErrorMessage,
    LoadingState,
    NumberPipe,
    PageHeading,
    PageLayout,
    PageLinks,
    SellerCard,
    Slot,
    Stat,
    StatGroup,
    TextPipe,
  ],
  templateUrl: './traceability-gaps-page.html',
  styles: `
    h2 {
      margin: 0 0 calc(var(--space) * 4);
      font: 600 1.375rem / 1.3 var(--font-heading);
    }
    ds-stat-group {
      display: block;
      margin-block-end: calc(var(--space) * 8);
    }
    core-page-links {
      display: block;
      margin-block-start: calc(var(--space) * 8);
    }
  `,
})
export class TraceabilityGapsPage {
  private readonly store = inject(TraderChecksStore);

  protected readonly list = this.store.list(() => REQUEST);
  protected readonly counts = {
    pending: this.store.count({ status: 'pending' }),
    active: this.store.count({ status: 'active' }),
    away: this.store.count({ status: 'away' }),
    blocked: this.store.count({ status: 'blocked' }),
  };
  protected readonly states = STATES;
  protected readonly links = LINKS;

  constructor() {
    describePage(() => ({
      title: 'Traceability gaps',
      description: 'How many traders lack which proof.',
      isPrivate: true,
    }));
  }
}
