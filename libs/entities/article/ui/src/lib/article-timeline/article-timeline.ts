import { Component, computed, input, signal } from '@angular/core';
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
import { MarketLink } from '@marketplace/core/navigation/ui';

import { ArticleTitlePipe } from '../article-title-pipe';

/** Articles in the order of goes online, month by month. */
@Component({
  selector: 'entity-article-timeline',
  imports: [ArticleTitlePipe, DatePipe, MarketLink, NumberPipe, TextPipe],
  templateUrl: './article-timeline.html',
  styleUrl: './article-timeline.scss',
})
export class ArticleTimeline {
  readonly articles = input.required<readonly Article[]>();
  /** Where one of them is, without the id. */
  readonly link = input<string>();

  protected readonly oldestFirst = signal(false);
  protected readonly months = computed(() => {
    const dated = this.articles()
      .filter((one) => one.publishAt)
      .sort((a, b) => (a.publishAt ?? '').localeCompare(b.publishAt ?? ''));
    if (!this.oldestFirst()) dated.reverse();
    const months = new Map<string, Article[]>();
    for (const one of dated) {
      const month = (one.publishAt ?? '').slice(0, 7);
      months.set(month, [...(months.get(month) ?? []), one]);
    }
    return [...months].map(([key, all]) => ({ key: `${key}-01`, all }));
  });
  protected words(
    options: readonly { value: string; label: string }[],
    value: string | undefined,
  ): string {
    return options.find((one) => one.value === value)?.label ?? '';
  }
  protected readonly ARTICLE_KIND_OPTIONS = ARTICLE_KIND_OPTIONS;
  protected readonly ARTICLE_STAGE_OPTIONS = ARTICLE_STAGE_OPTIONS;
}
