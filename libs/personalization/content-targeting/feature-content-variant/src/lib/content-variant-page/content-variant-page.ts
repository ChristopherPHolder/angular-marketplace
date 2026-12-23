import { Component, computed, inject } from '@angular/core';
import { ActionsMenu } from '@marketplace/core/actions/ui';
import { LoadFailure } from '@marketplace/core/errors/ui';
import { Attempt } from '@marketplace/core/errors/util';
import {
  Arrangement,
  Each,
  PageLayout,
  RecordHeading,
  Slot,
} from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { injectRouteId } from '@marketplace/core/navigation/data-access';
import { Permissions } from '@marketplace/core/permissions/util';
import { Moment, Moments, NextSteps } from '@marketplace/core/processes/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Alert } from '@marketplace/design-system/alert';
import { LoadingState } from '@marketplace/design-system/skeleton';
import {
  Article,
  ArticleStatus,
  articleTitle,
} from '@marketplace/entities/article/model';
import {
  ArticleHighlight,
  ArticleInspector,
  ArticleLabel,
  ArticleTile,
  ArticleTitlePipe,
} from '@marketplace/entities/article/ui';
import { ContentTargetingStore } from '@marketplace/personalization/content-targeting/data-access';
import { ContentVariantPageFacts } from '../content-variant-page-facts/content-variant-page-facts';
import { ContentVariantPageStory } from '../content-variant-page-story/content-variant-page-story';

/** One version, its audience and its results. */
@Component({
  selector: 'personalization-content-variant-page',
  imports: [
    ActionsMenu,
    Alert,
    Arrangement,
    ArticleHighlight,
    ArticleInspector,
    ArticleLabel,
    ArticleTile,
    ArticleTitlePipe,
    ContentVariantPageFacts,
    ContentVariantPageStory,
    Each,
    LoadFailure,
    LoadingState,
    Moments,
    NextSteps,
    PageLayout,
    RecordHeading,
    Slot,
    TextPipe,
  ],
  templateUrl: './content-variant-page.html',
  styles: `
    section {
      margin-block-start: calc(var(--space) * 8);
    }
    section:first-child {
      margin-block-start: 0;
    }
    h2 {
      margin: 0 0 calc(var(--space) * 4);
      font: 600 1.25rem / 1.3 var(--font-heading);
    }
  `,
})
export class ContentVariantPage {
  private readonly store = inject(ContentTargetingStore);
  private readonly permissions = inject(Permissions);
  protected readonly canEdit = computed(() =>
    this.permissions.can('personalization.content-targeting.manage'),
  );
  protected readonly saving = new Attempt();

  protected readonly id = injectRouteId();
  protected readonly article = this.store.one(this.id);
  private readonly around = this.store.list(() => ({ pageSize: 5 }));
  protected readonly others = computed(() =>
    this.around.hasValue()
      ? this.around.value().items.filter(({ id }) => id !== this.id())
      : [],
  );

  protected readonly moments = computed((): readonly Moment[] => {
    const article = this.article.hasValue() ? this.article.value() : undefined;
    return [
      { label: 'Goes online', at: article?.publishAt },
      { label: 'Published', at: article?.publishedAt },
      { label: 'Changed', at: article?.updatedAt },
    ];
  });
  protected readonly steps = computed(() =>
    this.article.hasValue() &&
    this.permissions.can('personalization.content-targeting.manage')
      ? this.store.steps(this.article.value())
      : [],
  );
  protected readonly moving = new Attempt();

  constructor() {
    describePage(() => {
      const article = this.article.hasValue()
        ? this.article.value()
        : undefined;
      return {
        title: article ? articleTitle(article) : 'Content variant',
        description: article?.summary,
        isPrivate: true,
      };
    });
  }

  protected async move(status: ArticleStatus): Promise<void> {
    const article = this.article.value();
    if (!article) return;
    await this.moving.run(async () =>
      this.article.set(await this.store.move(article, status)),
    );
  }
  protected async save(changes: Partial<Article>): Promise<void> {
    const article = this.article.value();
    if (!article) return;
    await this.saving.run(async () =>
      this.article.set(await this.store.change(article.id, changes)),
    );
  }
}
