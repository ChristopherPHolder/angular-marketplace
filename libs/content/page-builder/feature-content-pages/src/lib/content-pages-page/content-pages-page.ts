import { Component, computed, inject, signal } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { Attempt } from '@marketplace/core/errors/util';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Texts } from '@marketplace/core/localization/util';
import {
  Navigation,
  injectListAddress,
} from '@marketplace/core/navigation/data-access';
import { describePage } from '@marketplace/core/seo/data-access';
import {
  ListEmpty,
  ListFilters,
  ListPages,
  ListToolbar,
} from '@marketplace/core/tables/ui';
import { ListFilter } from '@marketplace/core/tables/util';
import { Alert } from '@marketplace/design-system/alert';
import { Button } from '@marketplace/design-system/button';
import { Dialog } from '@marketplace/design-system/dialog';
import { Icon } from '@marketplace/design-system/icon';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { ARTICLE_STATUSES, Article } from '@marketplace/entities/article/model';
import { ArticleStore } from '@marketplace/content/articles/data-access';
import { NewPage } from '../new-page/new-page';
import { PageTile } from '../page-tile/page-tile';

const PAGE_SIZE = 12;

const ORDERS = [
  { value: '-updatedAt', label: 'Last changed first' },
  { value: 'title', label: 'From A to Z' },
  { value: '-views', label: 'Most read first' },
];

const FILTERS: readonly ListFilter[] = [
  { name: 'status', label: 'Status', options: ARTICLE_STATUSES, isMain: true },
];

/** The pages a market built itself, drawn so that people find theirs again. */
@Component({
  selector: 'content-content-pages-page',
  imports: [
    Alert,
    Button,
    Dialog,
    ErrorMessage,
    Icon,
    ListEmpty,
    ListFilters,
    ListPages,
    ListToolbar,
    LoadingState,
    NewPage,
    PageHeading,
    PageLayout,
    PageTile,
    Slot,
    TextPipe,
  ],
  templateUrl: './content-pages-page.html',
  styles: `
    .list {
      display: grid;
      grid-template-columns: minmax(0, 1fr);
      gap: calc(var(--space) * 4);
    }

    .tiles {
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(min(100%, 16rem), 1fr));
      gap: calc(var(--space) * 4);
      margin: 0;
      padding: 0;
      list-style: none;
    }

    li {
      display: grid;
      min-inline-size: 0;
    }
  `,
})
export class ContentPagesPage {
  protected readonly store = inject(ArticleStore);
  private readonly navigation = inject(Navigation);
  private readonly texts = inject(Texts);

  protected readonly address = injectListAddress({
    sort: '-updatedAt',
    filters: ['status'],
    pageSize: PAGE_SIZE,
  });
  protected readonly pages = this.store.list(() => {
    const request = this.address.request();
    return { ...request, filters: { ...request.filters, kind: 'page' } };
  });
  protected readonly total = computed(() =>
    this.pages.hasValue() ? this.pages.value().total : undefined,
  );
  protected readonly orders = ORDERS;
  protected readonly filters = FILTERS;
  /** Other pages lead here with `?new=yes`. */
  protected readonly isStarting = signal(
    inject(ActivatedRoute).snapshot.queryParamMap.has('new'),
  );
  protected readonly work = new Attempt();

  constructor() {
    describePage(() => ({
      title: 'Pages',
      description: 'Pages you build yourself, section by section.',
      isPrivate: true,
    }));
  }

  protected open({ id }: Article): void {
    void this.navigation.open(`content/page-builder/page-builder/${id}`);
  }

  protected async copy(page: Article): Promise<void> {
    await this.work.run(async () => {
      const title = this.texts.text('Copy of {title}', { title: page.title });
      this.open(await this.store.copy(page, title));
    });
  }

  protected async remove({ id }: Article): Promise<void> {
    await this.work.run(() => this.store.remove(id));
  }
}
