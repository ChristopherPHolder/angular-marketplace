import { Component, computed, inject } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { ActivatedRoute } from '@angular/router';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { Attempt } from '@marketplace/core/errors/util';
import { Permissions } from '@marketplace/core/permissions/util';
import { Alert } from '@marketplace/design-system/alert';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { LoadingState } from '@marketplace/design-system/skeleton';
import {
  ArticleLoader,
  ArticleRepository,
} from '@marketplace/entities/article/data-access';
import { Article, ArticleDraft } from '@marketplace/entities/article/model';
import {
  ArticleCard,
  ArticleHighlight,
  ArticleInspector,
  ArticleLabel,
  ArticleTile,
  ArticleTitlePipe,
} from '@marketplace/entities/article/ui';

/** One record: article, the way it looks across the market. */
@Component({
  selector: 'records-article-record-page',
  imports: [
    Alert,
    ArticleCard,
    ArticleHighlight,
    ArticleInspector,
    ArticleLabel,
    ArticleTile,
    ArticleTitlePipe,
    ErrorMessage,
    LoadingState,
    MarketLink,
    PageHeading,
    PageLayout,
    Slot,
    TextPipe,
  ],
  templateUrl: './article-record-page.html',
  styleUrl: './article-record-page.scss',
})
export class ArticleRecordPage {
  private readonly params = toSignal(inject(ActivatedRoute).paramMap, {
    requireSync: true,
  });
  protected readonly id = computed(() => this.params().get('id') ?? '');
  private readonly repository = inject(ArticleRepository);
  private readonly permissions = inject(Permissions);
  protected readonly canManage = computed(() =>
    this.permissions.can('records.catalog.manage'),
  );
  protected readonly work = new Attempt(
    'That wasn’t saved. Try again in a moment.',
  );
  protected readonly record = inject(ArticleLoader).one(() => this.id());

  constructor() {
    describePage(() => ({
      title: 'Article',
      description: 'One record: article.',
      isPrivate: true,
    }));
  }

  protected async save(changes: Partial<Article>): Promise<void> {
    await this.work.run(() =>
      this.repository.change(this.id(), changes as Partial<ArticleDraft>),
    );
    this.record.reload();
  }
}
