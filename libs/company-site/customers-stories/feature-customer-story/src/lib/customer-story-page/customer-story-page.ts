import { Component, computed, inject } from '@angular/core';
import { CustomersStoriesStore } from '@marketplace/company-site/customers-stories/data-access';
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
import { CustomerStoryPageFacts } from '../customer-story-page-facts/customer-story-page-facts';
import { CustomerStoryPageStory } from '../customer-story-page-story/customer-story-page-story';

/** How they started, what changed and what they would do again. */
@Component({
  selector: 'company-site-customer-story-page',
  imports: [
    ActionsMenu,
    Alert,
    Arrangement,
    ArticleHighlight,
    ArticleInspector,
    ArticleLabel,
    ArticleTile,
    ArticleTitlePipe,
    CustomerStoryPageFacts,
    CustomerStoryPageStory,
    Each,
    LoadFailure,
    LoadingState,
    PageLayout,
    RecordHeading,
    Slot,
    TextPipe,
  ],
  templateUrl: './customer-story-page.html',
  styles: `
    h2 {
      margin: 0 0 calc(var(--space) * 4);
      font: 600 1.25rem / 1.3 var(--font-heading);
    }
  `,
})
export class CustomerStoryPage {
  private readonly store = inject(CustomersStoriesStore);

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
        title: article ? articleTitle(article) : 'Customer story',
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
