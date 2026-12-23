import { ResourceRef, Service, inject } from '@angular/core';
import { MarketStore } from '@marketplace/core/configuration/util';
import { describePage } from '@marketplace/core/seo/data-access';
import { ArticleLoader } from '@marketplace/entities/article/data-access';
import { Article, articleIn } from '@marketplace/entities/article/model';
import { MediaAssetLoader } from '@marketplace/entities/media-asset/data-access';

/** Enough for some years of news. */
const ALL = 100;

/**
 * What the company told the press: its releases, in the language somebody reads,
 * and the pictures anybody may print.
 */
@Service()
export class Press {
  private readonly articles = inject(ArticleLoader);
  private readonly assets = inject(MediaAssetLoader);
  private readonly market = inject(MarketStore);

  /** The newest first. Call it where `inject()` works, like the others. */
  releases(count = ALL) {
    return this.articles.list(() => ({
      filters: { kind: 'press-release', status: 'published' },
      sort: '-publishedAt',
      pageSize: count,
    }));
  }

  /** One of them. The page is about it, so it says so to search engines. */
  release(id: () => string | undefined): ResourceRef<Article | undefined> {
    const release = this.articles.one(id);
    describePage(() => {
      if (!release.hasValue()) return { title: 'Press release' };
      const { title, summary, picture } = this.read(release.value());
      return { title, description: summary, image: picture?.src };
    });
    return release;
  }

  /** The way it reads in the language of the page. */
  read(article: Article) {
    return articleIn(article, this.market.configuration().language);
  }

  /** What is in the folder for the press. */
  pictures(folder: string) {
    return this.assets.list(() => ({
      filters: { folder, kind: 'image', status: 'ready' },
      sort: 'name',
      pageSize: ALL,
    }));
  }
}
