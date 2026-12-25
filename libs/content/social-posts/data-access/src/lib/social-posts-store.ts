import { Service, inject } from '@angular/core';
import { KindStore, moreOf, oneOf } from '@marketplace/core/kinds/data-access';
import { Article, ArticleDraft } from '@marketplace/entities/article/model';
import {
  ArticleLoader,
  ArticleRepository,
} from '@marketplace/entities/article/data-access';
import { MediaAssetLoader } from '@marketplace/entities/media-asset/data-access';

/** What the market says on social networks. */
@Service()
export class SocialPostsStore extends KindStore<Article, ArticleDraft> {
  protected readonly domain = 'content/social-posts';
  protected readonly loader = inject(ArticleLoader);
  protected readonly repository = inject(ArticleRepository);
  protected override readonly moves = ['published', 'archived'] as const;
  readonly mediaAssets = moreOf(MediaAssetLoader);
  readonly mediaAsset = oneOf(MediaAssetLoader);
}
