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
import { CollectionsStore } from '@marketplace/discovery/collections/data-access';
import { CollectionSkeleton } from '@marketplace/entities/collection/ui';
import { CollectionIndexPageCards } from '../collection-index-page-cards/collection-index-page-cards';
import { CollectionIndexPageFilterBar } from '../collection-index-page-filter-bar/collection-index-page-filter-bar';

const ORDERS: readonly ListOrder[] = [
  { value: '-updatedAt', label: 'Newest first' },
  { value: 'updatedAt', label: 'Oldest first' },
  { value: '-followers', label: 'Followers: highest first' },
];

/** Put together by people who know what they like. */
@Component({
  selector: 'discovery-collection-index-page',
  imports: [
    CollectionIndexPageCards,
    CollectionIndexPageFilterBar,
    CollectionSkeleton,
    ErrorMessage,
    ListEmpty,
    ListPages,
    ListToolbar,
    PageHeading,
    PageLayout,
    Slot,
  ],
  templateUrl: './collection-index-page.html',
})
export class CollectionIndexPage {
  private readonly store = inject(CollectionsStore);

  protected readonly address = injectListAddress({
    sort: '-updatedAt',
    filters: ['kind'],
    always: { status: 'published' },
    pageSize: 24,
  });
  protected readonly list = this.store.list(this.address.request);
  protected readonly orders = ORDERS;

  constructor() {
    describePage(() => ({
      title: 'Collection index',
      description: 'Put together by people who know what they like.',
    }));
  }
}
