import { Component, inject } from '@angular/core';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { EmptyState } from '@marketplace/design-system/empty-state';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { ArticleRow } from '@marketplace/entities/article/ui';
import { LessonsStore } from '@marketplace/projects/lessons/data-access';
import {
  RecentLessonsOptions,
  readRecentLessonsOptions,
} from '../recent-lessons-options';

/** What teams wrote down after their projects. */
@Component({
  selector: 'projects-recent-lessons-widget',
  imports: [ArticleRow, EmptyState, ErrorMessage, LoadingState, TextPipe],
  templateUrl: './recent-lessons-widget.html',
  styles: `
    :host {
      display: block;
      container-type: inline-size;
    }
    h2 {
      margin: 0 0 calc(var(--space) * 4);
      font: 600 1.375rem / 1.3 var(--font-heading);
      text-wrap: balance;
    }
    .items {
      display: grid;
      gap: calc(var(--space) * 4);
      margin: 0;
      padding: 0;
      list-style: none;
    }
    .items {
      gap: 0;
      font-size: 0.875rem;
    }
    li {
      padding-block: calc(var(--space) * 2);
      border-block-end: 1px solid var(--color-border);
    }
  `,
  host: {
    '[hidden]': `options.whenEmpty === 'hide' && ((articles.hasValue() && !articles.value().items.length))`,
  },
})
export class RecentLessonsWidget {
  private readonly widget = injectWidget<RecentLessonsOptions>();
  protected readonly label = this.widget.label;
  private readonly store = inject(LessonsStore);
  protected readonly options = readRecentLessonsOptions(this.widget.options);
  protected readonly articles = this.store.list(() => ({
    sort: '-publishedAt',
    filters: { status: 'published' },
    pageSize: this.options.count,
  }));
}
