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
import { HolidaysStore } from '@marketplace/seller-success/holidays/data-access';

const REQUEST: ListRequest = { pageSize: 6 };
const STATES = [
  { status: 'pending', label: 'Waiting for approval' },
  { status: 'active', label: 'Active' },
  { status: 'away', label: 'Away' },
  { status: 'blocked', label: 'Blocked' },
] as const;
const LINKS: readonly PageLink[] = [
  {
    path: 'seller-success/holidays',
    label: 'Closures',
    hint: 'Listings affected while you are away.',
  },
  {
    path: 'seller-success/holidays/plan-a-closure',
    label: 'Plan a closure',
    hint: 'Say when your shop is shut.',
  },
  {
    path: 'seller-success/holidays/set-an-away-message',
    label: 'Set an away message',
    hint: 'What buyers read while you are gone.',
  },
];

/** Peaks, holidays and your own closed days. */
@Component({
  selector: 'seller-success-selling-calendar-page',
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
  templateUrl: './selling-calendar-page.html',
  styles: `
    h2 {
      margin: 0 0 calc(var(--space) * 4);
      font: 600 1.375rem / 1.3 var(--font-heading);
    }
    ds-stat-group {
      display: block;
      margin-block-end: calc(var(--space) * 8);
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
export class SellingCalendarPage {
  private readonly store = inject(HolidaysStore);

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
      title: 'Selling calendar',
      description: 'Peaks, holidays and your own closed days.',
      isPrivate: true,
    }));
  }
}
