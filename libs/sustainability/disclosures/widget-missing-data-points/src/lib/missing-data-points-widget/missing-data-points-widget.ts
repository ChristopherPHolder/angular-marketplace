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
import { DisclosuresStore } from '@marketplace/sustainability/disclosures/data-access';
import {
  MissingDataPointsOptions,
  readMissingDataPointsOptions,
} from '../missing-data-points-options';

/** Disclosures still in draft. */
@Component({
  selector: 'sustainability-missing-data-points-widget',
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
  templateUrl: './missing-data-points-widget.html',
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
export class MissingDataPointsWidget {
  private readonly widget = injectWidget<MissingDataPointsOptions>();
  protected readonly label = this.widget.label;
  private readonly store = inject(DisclosuresStore);
  protected readonly options = readMissingDataPointsOptions(
    this.widget.options,
  );
  protected readonly reports = this.store.list(() => ({
    sort: 'title',
    filters: { status: 'draft' },
    pageSize: this.options.count,
  }));
  protected readonly topicOptions = REPORT_TOPIC_OPTIONS;
}
