import { Component, computed, inject } from '@angular/core';
import { ProductTourStore } from '@marketplace/company-site/product-tour/data-access';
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
import { describePage } from '@marketplace/core/seo/data-access';
import { Alert } from '@marketplace/design-system/alert';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { Article, articleTitle } from '@marketplace/entities/article/model';
import {
  ArticleHighlight,
  ArticleInspector,
  ArticleLabel,
  ArticleTile,
  ArticleTitlePipe,
} from '@marketplace/entities/article/ui';
import { FeaturePageFacts } from '../feature-page-facts/feature-page-facts';
import { FeaturePageStory } from '../feature-page-story/feature-page-story';

/** What it does, and when it helps. */
@Component({
  selector: 'company-site-feature-page',
  imports: [
    ActionsMenu,
    Alert,
    Arrangement,
    ArticleHighlight,
    ArticleInspector,
    ArticleLabel,
    ArticleTile,
    ArticleTitlePipe,
    Each,
    FeaturePageFacts,
    FeaturePageStory,
    LoadFailure,
    LoadingState,
    PageLayout,
    RecordHeading,
    Slot,
    TextPipe,
  ],
  templateUrl: './feature-page.html',
  styles: `
    h2 {
      margin: 0 0 calc(var(--space) * 4);
      font: 600 1.25rem / 1.3 var(--font-heading);
    }
  `,
})
export class FeaturePage {
  private readonly store = inject(ProductTourStore);

  protected readonly saving = new Attempt();

  protected readonly id = injectRouteId();
  protected readonly article = this.store.one(this.id);
  private readonly around = this.store.list(() => ({ pageSize: 5 }));
  protected readonly others = computed(() =>
    this.around.hasValue()
      ? this.around.value().items.filter(({ id }) => id !== this.id())
      : [],
  );

  constructor() {
    describePage(() => {
      const article = this.article.hasValue()
        ? this.article.value()
        : undefined;
      return {
        title: article ? articleTitle(article) : 'Feature',
        description: article?.summary,
        image: article?.picture?.src,
      };
    });
  }

  protected async save(changes: Partial<Article>): Promise<void> {
    const article = this.article.value();
    if (!article) return;
    await this.saving.run(async () =>
      this.article.set(await this.store.change(article.id, changes)),
    );
  }
}
