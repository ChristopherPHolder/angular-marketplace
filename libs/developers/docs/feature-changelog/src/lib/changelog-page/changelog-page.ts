import { Component, inject } from '@angular/core';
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
  ListFilters,
  ListOrder,
  ListPages,
  ListToolbar,
} from '@marketplace/core/tables/ui';
import { ListFilter } from '@marketplace/core/tables/util';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { DocsStore } from '@marketplace/developers/docs/data-access';
import { ARTICLE_STAGE_OPTIONS } from '@marketplace/entities/article/model';
import { ArticleCard, ArticleWays } from '@marketplace/entities/article/ui';

const ORDERS: readonly ListOrder[] = [
  { value: '-updatedAt', label: 'Newest first' },
  { value: 'updatedAt', label: 'Oldest first' },
  { value: '-views', label: 'Views: highest first' },
];
const FILTERS: readonly ListFilter[] = [
  { name: 'stage', label: 'Stage', options: ARTICLE_STAGE_OPTIONS },
];

/** What changed for developers, newest first. */
@Component({
  selector: 'developers-changelog-page',
  imports: [
    Arrangement,
    ArticleCard,
    ArticleWays,
    Each,
    ErrorMessage,
    ListEmpty,
    ListFilters,
    ListPages,
    ListToolbar,
    LoadingState,
    PageHeading,
    PageLayout,
    Slot,
    TextPipe,
  ],
  templateUrl: './changelog-page.html',
})
export class ChangelogPage {
  private readonly store = inject(DocsStore);

  protected readonly address = injectListAddress({
    sort: '-updatedAt',
    filters: ['stage'],
    always: { kind: 'news' },
    pageSize: 24,
  });
  protected readonly list = this.store.list(this.address.request);
  protected readonly orders = ORDERS;
  protected readonly fields = FILTERS;

  constructor() {
    describePage(() => ({
      title: 'Changelog',
      description: 'What changed for developers, newest first.',
    }));
  }
}
