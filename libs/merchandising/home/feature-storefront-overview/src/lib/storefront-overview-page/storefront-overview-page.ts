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
import { ListingRow } from '@marketplace/entities/listing/ui';
import { HomeStore } from '@marketplace/merchandising/home/data-access';

const REQUEST: ListRequest = { pageSize: 6 };
const STATES = [
  { status: 'draft', label: 'Draft' },
  { status: 'review', label: 'In review' },
  { status: 'live', label: 'Live' },
  { status: 'reserved', label: 'Reserved' },
] as const;
const LINKS: readonly PageLink[] = [
  {
    path: 'merchandising/home',
    label: 'Merchandising tasks',
    hint: 'Listings that need a hand before shoppers see them.',
  },
  {
    path: 'merchandising/home/create-a-merchandising-task',
    label: 'Create a merchandising task',
    hint: 'Note what needs fixing, so it isn’t forgotten over the weekend.',
  },
  {
    path: 'merchandising/home/plan-the-week',
    label: 'Plan the week',
    hint: 'Decide what takes the front of the shop for the next seven days.',
  },
];

/** What shoppers meet first, and which parts of it pull their weight. */
@Component({
  selector: 'merchandising-storefront-overview-page',
  imports: [
    EmptyState,
    ErrorMessage,
    ListingRow,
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
  templateUrl: './storefront-overview-page.html',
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
export class StorefrontOverviewPage {
  private readonly store = inject(HomeStore);

  protected readonly list = this.store.list(() => REQUEST);
  protected readonly counts = {
    draft: this.store.count({ status: 'draft' }),
    review: this.store.count({ status: 'review' }),
    live: this.store.count({ status: 'live' }),
    reserved: this.store.count({ status: 'reserved' }),
  };
  protected readonly states = STATES;
  protected readonly links = LINKS;

  constructor() {
    describePage(() => ({
      title: 'Storefront overview',
      description:
        'What shoppers meet first, and which parts of it pull their weight.',
      isPrivate: true,
    }));
  }
}
