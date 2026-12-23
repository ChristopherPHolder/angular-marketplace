import { Component, computed, input, linkedSignal } from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';

import {
  ARTICLE_STATUSES,
  Article,
  nextArticleStatuses,
} from '@marketplace/entities/article/model';

/** Every status one article can have, where it is now and what may come next. */
@Component({
  selector: 'entity-article-flow',
  imports: [TextPipe],
  templateUrl: './article-flow.html',
  styleUrl: './article-flow.scss',
})
export class ArticleFlow {
  readonly article = input.required<Article>();

  protected readonly looking = linkedSignal(() => this.article().status);
  protected readonly steps = computed(() => {
    const next = nextArticleStatuses(this.article());
    return ARTICLE_STATUSES.map((status) => ({
      ...status,
      isCurrent: status.value === this.article().status,
      isNext: next.includes(status.value),
    }));
  });
  protected readonly after = computed(() => {
    const next = nextArticleStatuses({
      ...this.article(),
      status: this.looking(),
    });
    return ARTICLE_STATUSES.filter(({ value }) => next.includes(value));
  });
}
