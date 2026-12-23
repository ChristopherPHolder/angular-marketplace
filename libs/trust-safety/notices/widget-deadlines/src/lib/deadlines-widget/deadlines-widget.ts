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
import { ABUSE_REPORT_REASON_OPTIONS } from '@marketplace/entities/abuse-report/model';
import {
  AbuseReportLabel,
  AbuseReportTitlePipe,
} from '@marketplace/entities/abuse-report/ui';
import { NoticesStore } from '@marketplace/trust-safety/notices/data-access';
import { DeadlinesOptions, readDeadlinesOptions } from '../deadlines-options';

/** Notices that need a decision, the longest waiting first. */
@Component({
  selector: 'trust-safety-deadlines-widget',
  imports: [
    AbuseReportLabel,
    AbuseReportTitlePipe,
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
  templateUrl: './deadlines-widget.html',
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
    '[hidden]': `options.whenEmpty === 'hide' && ((abuseReports.hasValue() && !abuseReports.value().items.length))`,
  },
})
export class DeadlinesWidget {
  private readonly widget = injectWidget<DeadlinesOptions>();
  protected readonly label = this.widget.label;
  private readonly store = inject(NoticesStore);
  protected readonly options = readDeadlinesOptions(this.widget.options);
  protected readonly abuseReports = this.store.list(() => ({
    sort: 'reportedAt',
    filters: { status: 'open' },
    pageSize: this.options.count,
  }));
  protected readonly reasonOptions = ABUSE_REPORT_REASON_OPTIONS;
}
