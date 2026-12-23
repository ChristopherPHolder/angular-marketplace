import { Component, inject } from '@angular/core';
import { StoriesStore } from '@marketplace/community/stories/data-access';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import {
  Arrangement,
  Each,
  PageHeading,
  PageLayout,
  Slot,
} from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { injectListAddress } from '@marketplace/core/navigation/data-access';
import { describePage } from '@marketplace/core/seo/data-access';
import {
  ListEmpty,
  ListOrder,
  ListPages,
  ListToolbar,
} from '@marketplace/core/tables/ui';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { GuideCard, GuideWays } from '@marketplace/entities/guide/ui';

const ORDERS: readonly ListOrder[] = [
  { value: '-publishedAt', label: 'Newest first' },
  { value: 'publishedAt', label: 'Oldest first' },
  { value: '-minutes', label: 'Reading time: highest first' },
  { value: '-views', label: 'Views: highest first' },
];

/** What people made of what they bought here. */
@Component({
  selector: 'community-stories-page',
  imports: [
    Arrangement,
    Each,
    ErrorMessage,
    GuideCard,
    GuideWays,
    ListEmpty,
    ListPages,
    ListToolbar,
    LoadingState,
    PageHeading,
    PageLayout,
    Slot,
    TextPipe,
  ],
  templateUrl: './stories-page.html',
})
export class StoriesPage {
  private readonly store = inject(StoriesStore);

  protected readonly address = injectListAddress({
    sort: '-publishedAt',
    always: { kind: 'article' },
    pageSize: 24,
  });
  protected readonly list = this.store.list(this.address.request);
  protected readonly orders = ORDERS;

  constructor() {
    describePage(() => ({
      title: 'Stories',
      description: 'What people made of what they bought here.',
    }));
  }
}
