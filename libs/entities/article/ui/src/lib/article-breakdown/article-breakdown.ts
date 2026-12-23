import { Component, computed, input, signal } from '@angular/core';
import { NumberPipe, TextPipe } from '@marketplace/core/localization/ui';

import {
  ARTICLE_KIND_OPTIONS,
  ARTICLE_STAGE_OPTIONS,
  ARTICLE_STATUSES,
  Article,
} from '@marketplace/entities/article/model';

/** How many articles there are of each kind and what they add up to. */
@Component({
  selector: 'entity-article-breakdown',
  imports: [NumberPipe, TextPipe],
  templateUrl: './article-breakdown.html',
  styleUrl: './article-breakdown.scss',
})
export class ArticleBreakdown {
  readonly articles = input.required<readonly Article[]>();
  /** Where one of them is, without the id. */
  readonly link = input<string>();

  protected readonly by = signal<'status' | 'kind' | 'stage'>('status');
  protected readonly rows = computed(() => {
    const by = this.by();
    const options: readonly { value: string; label: string }[] =
      by === 'status'
        ? ARTICLE_STATUSES
        : by === 'kind'
          ? ARTICLE_KIND_OPTIONS
          : ARTICLE_STAGE_OPTIONS;
    const all = this.articles();
    return options.map(({ value, label }) => {
      const found = all.filter((one) => one[by] === value);
      return {
        value,
        label,
        count: found.length,
        share: all.length ? found.length / all.length : 0,
        sum: found.reduce((total, one) => total + (one.views ?? 0), 0),
      };
    });
  });
}
