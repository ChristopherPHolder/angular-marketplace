import { Component, computed, input, signal } from '@angular/core';
import {
  DatePipe,
  NumberPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';

import { Article } from '@marketplace/entities/article/model';

import { ArticleTitlePipe } from '../article-title-pipe';

/** What happened to one article and what is still ahead, from its dates. */
@Component({
  selector: 'entity-article-activity',
  imports: [ArticleTitlePipe, DatePipe, NumberPipe, TextPipe],
  templateUrl: './article-activity.html',
  styleUrl: './article-activity.scss',
})
export class ArticleActivity {
  readonly article = input.required<Article>();

  protected readonly pastOnly = signal(false);
  protected readonly moments = computed(() => {
    const now = new Date().toISOString();
    const all = [
      { label: 'Goes online', at: this.article().publishAt },
      { label: 'Published', at: this.article().publishedAt },
      { label: 'Changed', at: this.article().updatedAt },
    ]
      .flatMap(({ label, at }) =>
        at ? [{ label, at, isAhead: at > now }] : [],
      )
      .filter(({ isAhead }) => !this.pastOnly() || !isAhead)
      .sort((a, b) => a.at.localeCompare(b.at));
    return all.map((moment, index) => ({
      ...moment,
      days: index
        ? Math.round(
            (Date.parse(moment.at) - Date.parse(all[index - 1].at)) /
              86_400_000,
          )
        : undefined,
    }));
  });
}
