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
import { HomeStore } from '@marketplace/seller-relations/home/data-access';

const REQUEST: ListRequest = { pageSize: 6 };
const STATES = [
  { status: 'pending', label: 'Waiting for approval' },
  { status: 'active', label: 'Active' },
  { status: 'away', label: 'Away' },
  { status: 'blocked', label: 'Blocked' },
] as const;
const LINKS: readonly PageLink[] = [
  {
    path: 'seller-relations/home',
    label: 'Seller portfolio',
    hint: 'Your sellers, those at risk first.',
  },
  {
    path: 'seller-relations/home/add-a-seller-lead',
    label: 'Add a seller lead',
    hint: 'Somebody worth winning? Write it down before you forget.',
  },
  {
    path: 'seller-relations/home/assign-account-managers',
    label: 'Assign account managers',
    hint: 'Give every important seller one name to call.',
  },
];

/** How many sellers we have, how active and how concentrated. */
@Component({
  selector: 'seller-relations-seller-base-page',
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
  templateUrl: './seller-base-page.html',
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
export class SellerBasePage {
  private readonly store = inject(HomeStore);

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
      title: 'Seller base',
      description: 'How many sellers we have, how active and how concentrated.',
      isPrivate: true,
    }));
  }
}
