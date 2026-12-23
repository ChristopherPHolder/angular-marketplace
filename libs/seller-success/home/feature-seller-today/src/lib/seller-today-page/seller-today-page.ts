import { Component, computed, inject } from '@angular/core';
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
import { HomeStore } from '@marketplace/seller-success/home/data-access';

const REQUEST: ListRequest = { pageSize: 6 };
const LINKS: readonly PageLink[] = [
  {
    path: 'seller-success/home',
    label: 'Seller tasks',
    hint: 'Things to do, the most urgent first.',
  },
  {
    path: 'seller-success/home/ask-for-help-with-a-task',
    label: 'Ask for help with a task',
    hint: 'Stuck? Tell us where.',
  },
  {
    path: 'seller-success/home/set-selling-goals',
    label: 'Set selling goals',
    hint: 'Say what you want to reach this month.',
  },
];

/** Your shop at a glance and what needs you. */
@Component({
  selector: 'seller-success-seller-today-page',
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
  templateUrl: './seller-today-page.html',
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
export class SellerTodayPage {
  private readonly store = inject(HomeStore);

  protected readonly sellers = this.store.sellers(() => REQUEST);
  protected readonly total = computed(() =>
    this.sellers.hasValue() ? this.sellers.value().total : undefined,
  );

  protected readonly links = LINKS;

  constructor() {
    describePage(() => ({
      title: 'Seller today',
      description: 'Your shop at a glance and what needs you.',
      isPrivate: true,
    }));
  }
}
