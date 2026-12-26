import {
  Component,
  computed,
  inject,
  linkedSignal,
  signal,
} from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import {
  ARTICLES_ON_A_PAGE,
  ArticleStore,
} from '@marketplace/content/articles/data-access';
import { ArticleMarks } from '@marketplace/content/articles/ui';
import { keepShowing } from '@marketplace/core/api/util';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { Attempt } from '@marketplace/core/errors/util';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { LANGUAGES } from '@marketplace/core/localization/data-access';
import { ChoicePipe, TextPipe } from '@marketplace/core/localization/ui';
import { Texts } from '@marketplace/core/localization/util';
import {
  Navigation,
  injectListAddress,
} from '@marketplace/core/navigation/data-access';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import {
  BulkActions,
  BulkStep,
  DataTable,
  ListEmpty,
  ListFilters,
  ListPages,
  ListToolbar,
  TableCell,
} from '@marketplace/core/tables/ui';
import {
  ListFilter,
  NOTHING_SELECTED,
  Selection,
  TableColumn,
  TableSort,
} from '@marketplace/core/tables/util';
import { Alert } from '@marketplace/design-system/alert';
import { Button } from '@marketplace/design-system/button';
import { Dialog } from '@marketplace/design-system/dialog';
import { Icon } from '@marketplace/design-system/icon';
import { LoadingState } from '@marketplace/design-system/skeleton';
import {
  Article,
  ARTICLE_KIND,
  ARTICLE_KIND_OPTIONS,
  ARTICLE_STAGE_OPTIONS,
  ARTICLE_STATUSES,
  hasUnpublishedChanges,
} from '@marketplace/entities/article/model';
import { NewArticle } from '../new-article/new-article';

type Step = 'published' | 'archived';

const COLUMNS: readonly TableColumn<Article>[] = [
  {
    key: 'title',
    label: 'Article',
    value: ({ title }) => title,
    isSortable: true,
  },
  { key: 'status', label: 'Status', value: ({ status }) => status },
  { key: 'topic', label: 'Topic', value: ({ topic }) => topic },
  { key: 'authorName', label: 'By', value: ({ authorName }) => authorName },
  {
    key: 'updatedAt',
    label: 'Changed',
    value: ({ updatedAt }) => new Date(updatedAt),
    isSortable: true,
  },
  {
    key: 'views',
    label: 'Read',
    value: ({ views }) => views,
    align: 'end',
    isSortable: true,
  },
];

/** Everything a market has written, and where each text stands. */
@Component({
  selector: 'content-articles-page',
  imports: [
    Alert,
    ArticleMarks,
    BulkActions,
    Button,
    ChoicePipe,
    DataTable,
    Dialog,
    ErrorMessage,
    Icon,
    ListEmpty,
    ListFilters,
    ListPages,
    ListToolbar,
    LoadingState,
    MarketLink,
    NewArticle,
    PageHeading,
    PageLayout,
    Slot,
    TableCell,
    TextPipe,
  ],
  templateUrl: './articles-page.html',
  styleUrl: './articles-page.scss',
})
export class ArticlesPage {
  protected readonly store = inject(ArticleStore);
  private readonly navigation = inject(Navigation);
  private readonly texts = inject(Texts);
  private readonly languages = inject(LANGUAGES);

  protected readonly address = injectListAddress({
    sort: '-updatedAt',
    filters: ['status', 'kind', 'stage', 'topic', 'language'],
    pageSize: ARTICLES_ON_A_PAGE,
  });
  protected readonly articles = keepShowing(
    this.store.list(this.address.request),
  );
  private readonly topics = this.store.topics();
  private readonly shown = computed(() =>
    this.articles.hasValue() ? this.articles.value().items : [],
  );
  protected readonly total = computed(() =>
    this.articles.hasValue() ? this.articles.value().total : undefined,
  );

  protected readonly filters = computed<readonly ListFilter[]>(() => [
    {
      name: 'status',
      label: 'Status',
      options: ARTICLE_STATUSES,
      isMain: true,
    },
    { name: 'kind', label: 'Kind', options: ARTICLE_KIND_OPTIONS },
    { name: 'stage', label: 'Approval', options: ARTICLE_STAGE_OPTIONS },
    {
      name: 'topic',
      label: 'Topic',
      options: (this.topics.hasValue() ? this.topics.value() : []).map(
        (topic) => ({ value: topic, label: topic }),
      ),
    },
    // Not worth a question where everybody writes in one language.
    ...(this.languages.length > 1
      ? [
          {
            name: 'language',
            label: 'Written in',
            options: this.languages.map(({ code, name }) => ({
              value: code,
              label: name,
            })),
          },
        ]
      : []),
  ]);
  protected readonly columns = COLUMNS;
  protected readonly nothing = NOTHING_SELECTED;
  protected readonly kinds = ARTICLE_KIND_OPTIONS;
  protected readonly idOf = ({ id }: Article) => id;
  protected readonly titleOf = ({ title }: Article) => title;
  protected readonly sort = computed<TableSort>(() => {
    const sort = this.address.sort();
    return {
      key: sort.replace(/^-/, ''),
      direction: sort.startsWith('-') ? 'descending' : 'ascending',
    };
  });

  /** Only what is in sight, so that nobody changes what they can't see. */
  protected readonly selected = linkedSignal<readonly Article[], Selection>({
    source: this.shown,
    computation: () => NOTHING_SELECTED,
  });
  private readonly chosen = computed(() =>
    this.shown().filter(({ id }) => this.selected().has(id)),
  );
  protected readonly steps = computed<readonly BulkStep<Step>[]>(() =>
    [
      ...(this.chosen().some((article) => this.store.canPublish(article))
        ? [{ value: 'published' as const, label: 'Publish' }]
        : []),
      { value: 'archived' as const, label: 'Archive' },
    ].map((step) => ({
      ...step,
      count: this.chosen().filter((article) =>
        this.isAllowed(article, step.value),
      ).length,
    })),
  );
  /** Other pages lead here with `?new=yes`. */
  protected readonly isStarting = signal(
    inject(ActivatedRoute).snapshot.queryParamMap.has('new'),
  );
  protected readonly work = new Attempt(
    'That didn’t work for all of them. Open them to see why.',
  );

  constructor() {
    describePage(() => ({
      title: 'Articles',
      description: 'Everything you have written, and where it stands.',
      isPrivate: true,
    }));
  }

  protected order(sort: TableSort | undefined): void {
    this.address.show({
      sort: sort && `${sort.direction === 'descending' ? '-' : ''}${sort.key}`,
    });
  }

  protected open({ id }: Article): void {
    void this.navigation.open(`content/articles/article-editor/${id}`);
  }

  protected async copy(article: Article): Promise<void> {
    await this.work.run(async () => {
      const title = this.texts.text('Copy of {title}', {
        title: article.title,
      });
      this.open(await this.store.copy(article, title));
    });
  }

  protected async move(step: Step): Promise<void> {
    const articles = this.chosen().filter((article) =>
      this.isAllowed(article, step),
    );
    await this.work.run(async () => {
      // One after the other: the list loads again after each of them.
      for (const article of articles) {
        await (step === 'published'
          ? this.store.publish(article)
          : this.store.move(article.id, step));
      }
    });
  }

  protected async remove(): Promise<void> {
    const ids = this.chosen().map(({ id }) => id);
    await this.work.run(async () => {
      for (const id of ids) await this.store.remove(id);
    });
  }

  private isAllowed(article: Article, step: Step): boolean {
    const isTheirs = step !== 'published' || this.store.canPublish(article);
    return isTheirs && canTake(article, step);
  }
}

function canTake(article: Article, step: Step): boolean {
  if (article.status === step) {
    return step === 'published' && hasUnpublishedChanges(article);
  }
  return ARTICLE_KIND.canBecome(article, step);
}
