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
import { REPORT_TOPIC_OPTIONS } from '@marketplace/entities/report/model';
import { ReportLabel, ReportTitlePipe } from '@marketplace/entities/report/ui';
import { AccountReviewsStore } from '@marketplace/seller-relations/account-reviews/data-access';
import {
  OpenActionsOptions,
  readOpenActionsOptions,
} from '../open-actions-options';

/** The latest account reviews and what was agreed in them. */
@Component({
  selector: 'seller-relations-open-actions-widget',
  imports: [
    ChoicePipe,
    DatePipe,
    EmptyState,
    ErrorMessage,
    Link,
    LoadingState,
    MarketLink,
    ReportLabel,
    ReportTitlePipe,
    Table,
    TableContainer,
    TextPipe,
  ],
  templateUrl: './open-actions-widget.html',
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
    '[hidden]': `options.whenEmpty === 'hide' && ((reports.hasValue() && !reports.value().items.length))`,
  },
})
export class OpenActionsWidget {
  private readonly widget = injectWidget<OpenActionsOptions>();
  protected readonly label = this.widget.label;
  private readonly store = inject(AccountReviewsStore);
  protected readonly options = readOpenActionsOptions(this.widget.options);
  protected readonly reports = this.store.list(() => ({
    sort: '-lastRunAt',
    filters: { status: 'published' },
    pageSize: this.options.count,
  }));
  protected readonly topicOptions = REPORT_TOPIC_OPTIONS;
}
