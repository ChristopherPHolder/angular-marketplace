import { Component, computed, input } from '@angular/core';
import {
  DatePipe,
  NumberPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';

import {
  ARTICLE_KIND_OPTIONS,
  ARTICLE_STAGE_OPTIONS,
  Article,
} from '@marketplace/entities/article/model';

import { ArticleTitlePipe } from '../article-title-pipe';

/** All articles as one table for paper, with sums below. */
@Component({
  selector: 'entity-article-list-sheet',
  imports: [ArticleTitlePipe, DatePipe, NumberPipe, TextPipe],
  templateUrl: './article-list-sheet.html',
  styleUrl: './article-list-sheet.scss',
})
export class ArticleListSheet {
  readonly articles = input.required<readonly Article[]>();
  /** Where one of them is, without the id. */
  readonly link = input<string>();

  protected readonly sums = computed(() => {
    const all = this.articles();
    return {
      views: all.reduce((total, one) => total + (one.views ?? 0), 0),
    };
  });

  protected words(
    options: readonly { value: string; label: string }[],
    value: string | undefined,
  ): string {
    return options.find((one) => one.value === value)?.label ?? '';
  }
  protected readonly ARTICLE_KIND_OPTIONS = ARTICLE_KIND_OPTIONS;
  protected readonly ARTICLE_STAGE_OPTIONS = ARTICLE_STAGE_OPTIONS;

  protected print(): void {
    globalThis.print?.();
  }
}
