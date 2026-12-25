import { Component, computed, input } from '@angular/core';
import { choiceIn } from '@marketplace/core/kinds/util';
import { DatePipe, TextPipe } from '@marketplace/core/localization/ui';
import { Badge, BadgeTone } from '@marketplace/design-system/badge';
import {
  Article,
  ARTICLE_STATUSES,
  hasUnpublishedChanges,
} from '@marketplace/entities/article/model';

interface Mark {
  readonly label: string;
  readonly tone: BadgeTone;
}

/** Where an article stands, and what is still to do before people read it. */
@Component({
  selector: 'content-article-marks',
  imports: [Badge, DatePipe, TextPipe],
  template: `
    @for (mark of marks(); track mark.label) {
      <ds-badge [tone]="mark.tone">{{ mark.label | text }}</ds-badge>
    }
    @if (article().status === 'scheduled') {
      <small>{{ article().publishAt | date: 'short' }}</small>
    }
  `,
  styles: `
    :host {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      gap: var(--space) calc(var(--space) * 2);
    }

    small {
      color: var(--color-text-muted);
    }
  `,
})
export class ArticleMarks {
  readonly article = input.required<Article>();

  protected readonly marks = computed<readonly Mark[]>(() => {
    const article = this.article();
    const marks: Mark[] = [choiceIn(ARTICLE_STATUSES, article.status)];
    if (hasUnpublishedChanges(article)) {
      marks.push({ label: 'Changes waiting', tone: 'warning' });
    }
    if (article.stage === 'review') {
      marks.push({ label: 'Waiting for approval', tone: 'primary' });
    }
    return marks;
  });
}
