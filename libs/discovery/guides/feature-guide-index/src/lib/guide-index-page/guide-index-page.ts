import { Component, inject } from '@angular/core';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { injectListAddress } from '@marketplace/core/navigation/data-access';
import { describePage } from '@marketplace/core/seo/data-access';
import {
  ListEmpty,
  ListOrder,
  ListPages,
  ListToolbar,
} from '@marketplace/core/tables/ui';
import { GuidesStore } from '@marketplace/discovery/guides/data-access';
import { GuideSkeleton } from '@marketplace/entities/guide/ui';
import { GuideIndexPageCards } from '../guide-index-page-cards/guide-index-page-cards';
import { GuideIndexPageFilterBar } from '../guide-index-page-filter-bar/guide-index-page-filter-bar';

const ORDERS: readonly ListOrder[] = [
  { value: '-publishedAt', label: 'Newest first' },
  { value: 'publishedAt', label: 'Oldest first' },
  { value: '-minutes', label: 'Reading time: highest first' },
  { value: '-views', label: 'Views: highest first' },
];

/** Advice from people who have bought a lot, and sent some of it back. */
@Component({
  selector: 'discovery-guide-index-page',
  imports: [
    ErrorMessage,
    GuideIndexPageCards,
    GuideIndexPageFilterBar,
    GuideSkeleton,
    ListEmpty,
    ListPages,
    ListToolbar,
    PageHeading,
    PageLayout,
    Slot,
  ],
  templateUrl: './guide-index-page.html',
})
export class GuideIndexPage {
  private readonly store = inject(GuidesStore);

  protected readonly address = injectListAddress({
    sort: '-publishedAt',
    filters: ['kind'],
    always: { status: 'published' },
    pageSize: 24,
  });
  protected readonly list = this.store.list(this.address.request);
  protected readonly orders = ORDERS;

  constructor() {
    describePage(() => ({
      title: 'Guides and advice',
      description:
        'Advice from people who have bought a lot, and sent some of it back.',
    }));
  }
}
