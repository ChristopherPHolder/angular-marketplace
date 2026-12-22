import { Component, computed, input } from '@angular/core';
import { DatePipe, TextPipe } from '@marketplace/core/localization/ui';
import { Icon } from '@marketplace/design-system/icon';
import {
  Article,
  hasUnpublishedChanges,
} from '@marketplace/entities/article/model';

/** What people look for in an article. Every larger view has it in it. */
@Component({
  selector: 'entity-article-highlight',
  imports: [DatePipe, Icon, TextPipe],
  templateUrl: './article-highlight.html',
  styleUrl: './article-highlight.scss',
})
export class ArticleHighlight {
  readonly article = input.required<Article>();

  protected readonly isWaiting = computed(() =>
    hasUnpublishedChanges(this.article()),
  );
}
