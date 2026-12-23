import { Component, input, signal } from '@angular/core';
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

/** Everything about one article beside a list, in groups that fold. */
@Component({
  selector: 'entity-article-detail-panel',
  imports: [ArticleTitlePipe, DatePipe, NumberPipe, TextPipe],
  templateUrl: './article-detail-panel.html',
  styleUrl: './article-detail-panel.scss',
})
export class ArticleDetailPanel {
  readonly article = input.required<Article>();

  protected readonly copied = signal(false);
  protected words(
    options: readonly { value: string; label: string }[],
    value: string | undefined,
  ): string {
    return options.find((one) => one.value === value)?.label ?? '';
  }
  protected readonly ARTICLE_KIND_OPTIONS = ARTICLE_KIND_OPTIONS;
  protected readonly ARTICLE_STAGE_OPTIONS = ARTICLE_STAGE_OPTIONS;

  protected async copy(): Promise<void> {
    await globalThis.navigator?.clipboard?.writeText(this.article().id);
    this.copied.set(true);
  }
}
