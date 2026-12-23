import {
  ResourceRef,
  Service,
  inject,
  resource,
  untracked,
} from '@angular/core';
import { ApiError } from '@marketplace/core/api/util';
import { MarketStore } from '@marketplace/core/configuration/util';
import { ArticleRepository } from '@marketplace/entities/article/data-access';
import { Article } from '@marketplace/entities/article/model';

export interface AskedPage {
  /** The end of its address. */
  readonly slug: string;
  /** The id, for somebody who works on it and wants to see it before others. */
  readonly draft?: string;
}

/** Finds the pages a market built, by their address. */
@Service()
export class PublishedPages {
  private readonly repository = inject(ArticleRepository);
  private readonly market = inject(MarketStore);

  page(asked: () => AskedPage): ResourceRef<Article | undefined> {
    const { slug, draft } = untracked(asked);
    const { market } = untracked(this.market.configuration);
    return resource({
      id: `page:${market}:${draft ?? slug}`,
      params: asked,
      loader: ({ params }) =>
        params.draft
          ? this.repository.get(params.draft)
          : this.find(params.slug),
    });
  }

  private async find(slug: string): Promise<Article> {
    const { items } = await this.repository.list({
      filters: { slug, kind: 'page', status: 'published' },
      pageSize: 1,
    });
    if (!items.length) throw new ApiError(404, 'There is no page like this');
    return items[0];
  }
}
