import { Component, computed, input } from '@angular/core';
import { NumberPipe, TextPipe } from '@marketplace/core/localization/ui';

import {
  ARTICLE_KIND_OPTIONS,
  ARTICLE_STAGE_OPTIONS,
  ARTICLE_STATUSES,
  Article,
} from '@marketplace/entities/article/model';
import { MarketLink } from '@marketplace/core/navigation/ui';

import { ArticleTitlePipe } from '../article-title-pipe';

/** Articles in one column for each status, with what each column adds up to. */
@Component({
  selector: 'entity-article-board',
  imports: [ArticleTitlePipe, MarketLink, NumberPipe, TextPipe],
  templateUrl: './article-board.html',
  styleUrl: './article-board.scss',
})
export class ArticleBoard {
  readonly articles = input.required<readonly Article[]>();
  /** Where one of them is, without the id. */
  readonly link = input<string>();

  protected readonly columns = computed(() =>
    ARTICLE_STATUSES.map((status) => {
      const all = this.articles().filter((one) => one.status === status.value);
      return {
        status,
        all,
        sum: all.reduce((total, one) => total + (one.views ?? 0), 0),
      };
    }),
  );

  protected words(
    options: readonly { value: string; label: string }[],
    value: string | undefined,
  ): string {
    return options.find((one) => one.value === value)?.label ?? '';
  }
  protected readonly ARTICLE_KIND_OPTIONS = ARTICLE_KIND_OPTIONS;
  protected readonly ARTICLE_STAGE_OPTIONS = ARTICLE_STAGE_OPTIONS;
}
