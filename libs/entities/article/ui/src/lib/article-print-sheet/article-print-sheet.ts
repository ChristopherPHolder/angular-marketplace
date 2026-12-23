import { Component, input } from '@angular/core';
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

import { ArticleLabel } from '../article-label/article-label';
import { ArticleTitlePipe } from '../article-title-pipe';

/** One article on a sheet of paper, with room to sign. */
@Component({
  selector: 'entity-article-print-sheet',
  imports: [ArticleLabel, ArticleTitlePipe, DatePipe, NumberPipe, TextPipe],
  templateUrl: './article-print-sheet.html',
  styleUrl: './article-print-sheet.scss',
})
export class ArticlePrintSheet {
  readonly article = input.required<Article>();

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
