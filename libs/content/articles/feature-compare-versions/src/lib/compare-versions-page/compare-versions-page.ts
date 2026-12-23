import {
  Component,
  computed,
  inject,
  linkedSignal,
  signal,
} from '@angular/core';
import { LoadFailure } from '@marketplace/core/errors/ui';
import { Attempt } from '@marketplace/core/errors/util';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Texts } from '@marketplace/core/localization/util';
import {
  Navigation,
  injectRouteId,
} from '@marketplace/core/navigation/data-access';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Alert } from '@marketplace/design-system/alert';
import { Button } from '@marketplace/design-system/button';
import { EmptyState } from '@marketplace/design-system/empty-state';
import { FormField } from '@marketplace/design-system/form-field';
import { Icon } from '@marketplace/design-system/icon';
import { Select } from '@marketplace/design-system/select';
import { Skeleton } from '@marketplace/design-system/skeleton';
import { Switch } from '@marketplace/design-system/switch';
import { ArticleStore } from '@marketplace/content/articles/data-access';
import {
  ArticleVersion,
  compareArticles,
  versionsOf,
} from '@marketplace/content/articles/util';
import { ChangedWords } from '../changed-words/changed-words';
import { ComparedBlock } from '../compared-block/compared-block';

/** What an article said before, what it says now, and a way back. */
@Component({
  selector: 'content-compare-versions-page',
  imports: [
    Alert,
    Button,
    ChangedWords,
    ComparedBlock,
    EmptyState,
    FormField,
    Icon,
    LoadFailure,
    MarketLink,
    PageHeading,
    PageLayout,
    Select,
    Skeleton,
    Slot,
    Switch,
    TextPipe,
  ],
  templateUrl: './compare-versions-page.html',
  styleUrl: './compare-versions-page.scss',
})
export class CompareVersionsPage {
  protected readonly id = injectRouteId();
  protected readonly store = inject(ArticleStore);
  private readonly navigation = inject(Navigation);
  private readonly texts = inject(Texts);

  protected readonly article = this.store.article(this.id);
  protected readonly history = this.store.history(this.id);
  protected readonly versions = computed(() =>
    this.article.hasValue()
      ? versionsOf(
          this.article.value(),
          // Without a history there is still what is online.
          this.history.hasValue() ? this.history.value() : [],
        )
      : [],
  );
  protected readonly newer = linkedSignal(() => this.versions()[0]?.id ?? '');
  protected readonly older = linkedSignal(() => this.versions()[1]?.id ?? '');
  protected readonly onlyChanges = signal(false);
  protected readonly comparison = computed(() => {
    const [before, after] = [this.find(this.older()), this.find(this.newer())];
    return before && after && compareArticles(before.words, after.words);
  });
  protected readonly blocks = computed(
    () =>
      this.comparison()?.blocks.filter(
        ({ kind }) => !this.onlyChanges() || kind !== 'same',
      ) ?? [],
  );
  protected readonly work = new Attempt();

  constructor() {
    describePage(() => ({
      title: 'Compare versions',
      description: 'See what changed in an article, and go back.',
      isPrivate: true,
    }));
  }

  /** "Before, December 3, 10:20, Edda Editor" */
  protected nameOf({ label, at, personName }: ArticleVersion): string {
    return [
      this.texts.text(label),
      at && this.texts.date(new Date(at), 'short'),
      personName,
    ]
      .filter(Boolean)
      .join(', ');
  }

  /** What it said then becomes what somebody works on. Nobody else sees it yet. */
  protected async bringBack(): Promise<void> {
    const version = this.find(this.older());
    if (!version || !this.article.hasValue()) return;
    const article = this.article.value();
    if (await this.work.run(() => this.store.write(article, version.words))) {
      void this.navigation.open(
        `content/articles/article-editor/${article.id}`,
      );
    }
  }

  private find(id: string): ArticleVersion | undefined {
    return this.versions().find((version) => version.id === id);
  }
}
