import { Component, computed, inject, signal } from '@angular/core';
import { TranslationDeskStore } from '@marketplace/content/translation-desk/data-access';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { Attempt } from '@marketplace/core/errors/util';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { injectListAddress } from '@marketplace/core/navigation/data-access';
import { Permissions } from '@marketplace/core/permissions/util';
import { sharedSteps } from '@marketplace/core/processes/util';
import { describePage } from '@marketplace/core/seo/data-access';
import {
  BulkActions,
  ListEmpty,
  ListFilters,
  ListOrder,
  ListPages,
  ListToolbar,
} from '@marketplace/core/tables/ui';
import {
  ListFilter,
  NOTHING_SELECTED,
  Selection,
} from '@marketplace/core/tables/util';
import { Alert } from '@marketplace/design-system/alert';
import { LoadingState } from '@marketplace/design-system/skeleton';
import {
  ARTICLE_KIND_OPTIONS,
  ARTICLE_STAGE_OPTIONS,
  ArticleStatus,
} from '@marketplace/entities/article/model';
import { ArticleWays } from '@marketplace/entities/article/ui';
import { ContentToTranslatePageTable } from '../content-to-translate-page-table/content-to-translate-page-table';

const ORDERS: readonly ListOrder[] = [
  { value: '-updatedAt', label: 'Newest first' },
  { value: 'updatedAt', label: 'Oldest first' },
  { value: '-views', label: 'Views: highest first' },
];
const FILTERS: readonly ListFilter[] = [
  { name: 'kind', label: 'Kind', options: ARTICLE_KIND_OPTIONS },
  { name: 'stage', label: 'Stage', options: ARTICLE_STAGE_OPTIONS },
];

/** Published texts that are missing a language. */
@Component({
  selector: 'content-content-to-translate-page',
  imports: [
    Alert,
    ArticleWays,
    BulkActions,
    ContentToTranslatePageTable,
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
  templateUrl: './content-to-translate-page.html',
})
export class ContentToTranslatePage {
  private readonly store = inject(TranslationDeskStore);
  private readonly permissions = inject(Permissions);
  protected readonly canManage = computed(() =>
    this.permissions.can('content.translation-desk.manage'),
  );
  protected readonly address = injectListAddress({
    sort: '-updatedAt',
    filters: ['kind', 'stage'],
    always: { status: 'published' },
  });
  protected readonly list = this.store.list(this.address.request);
  protected readonly orders = ORDERS;
  protected readonly fields = FILTERS;

  protected readonly nothing = NOTHING_SELECTED;
  protected readonly chosen = signal<Selection>(NOTHING_SELECTED);
  protected readonly chosenOnes = computed(() =>
    this.list.hasValue()
      ? this.list.value().items.filter(({ id }) => this.chosen().has(id))
      : [],
  );
  protected readonly steps = computed(() =>
    sharedSteps(this.chosenOnes(), (one) => this.store.steps(one)),
  );
  protected readonly work = new Attempt(
    'That didn’t work for all of them. Try again in a moment.',
  );

  constructor() {
    describePage(() => ({
      title: 'Content to translate',
      description: 'Published texts that are missing a language.',
      isPrivate: true,
    }));
  }

  protected async moveAll(status: ArticleStatus): Promise<void> {
    const possible = this.chosenOnes().filter((one) =>
      this.store.steps(one).some(({ value }) => value === status),
    );
    const isDone = await this.work.run(() =>
      Promise.all(possible.map((one) => this.store.move(one, status))),
    );
    if (isDone) this.chosen.set(NOTHING_SELECTED);
  }

  protected async removeAll(): Promise<void> {
    if (await this.work.run(() => this.store.remove(this.chosen())))
      this.chosen.set(NOTHING_SELECTED);
  }
  protected moveThese(
    ids: readonly string[],
    status: ArticleStatus,
  ): Promise<void> {
    this.chosen.set(new Set(ids));
    return this.moveAll(status);
  }
}
