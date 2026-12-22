import { Component, computed, input } from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Badge } from '@marketplace/design-system/badge';
import {
  ARTICLE_STATUSES,
  Article,
  articleOption,
} from '@marketplace/entities/article/model';

/** Where it stands, in a word and a color: draft, scheduled, online, archived. */
@Component({
  selector: 'entity-article-label',
  imports: [Badge, TextPipe],
  templateUrl: './article-label.html',
  styleUrl: './article-label.scss',
})
export class ArticleLabel {
  readonly article = input.required<Article>();

  protected readonly status = computed(() =>
    articleOption(ARTICLE_STATUSES, this.article().status),
  );
}
