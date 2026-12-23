import { Component, inject } from '@angular/core';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import {
  ChoicePipe,
  DatePipe,
  TextPipe,
} from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { EmptyState } from '@marketplace/design-system/empty-state';
import { Link } from '@marketplace/design-system/link';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { Table, TableContainer } from '@marketplace/design-system/table';
import { ARTICLE_KIND_OPTIONS } from '@marketplace/entities/article/model';
import {
  ArticleLabel,
  ArticleTitlePipe,
} from '@marketplace/entities/article/ui';
import { KnowledgeStore } from '@marketplace/helpdesk/knowledge/data-access';
import {
  DueForReviewOptions,
  readDueForReviewOptions,
} from '../due-for-review-options';

/** Published answers, the oldest first. */
@Component({
  selector: 'helpdesk-due-for-review-widget',
  imports: [
    ArticleLabel,
    ArticleTitlePipe,
    ChoicePipe,
    DatePipe,
    EmptyState,
    ErrorMessage,
    Link,
    LoadingState,
    MarketLink,
    Table,
    TableContainer,
    TextPipe,
  ],
  templateUrl: './due-for-review-widget.html',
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
    tbody th {
      font-weight: 600;
      text-align: start;
    }
  `,
  host: {
    '[hidden]': `options.whenEmpty === 'hide' && ((articles.hasValue() && !articles.value().items.length))`,
  },
})
export class DueForReviewWidget {
  private readonly widget = injectWidget<DueForReviewOptions>();
  protected readonly label = this.widget.label;
  private readonly store = inject(KnowledgeStore);
  protected readonly options = readDueForReviewOptions(this.widget.options);
  protected readonly articles = this.store.list(() => ({
    sort: 'updatedAt',
    filters: { status: 'published' },
    pageSize: this.options.count,
  }));
  protected readonly kindOptions = ARTICLE_KIND_OPTIONS;
}
