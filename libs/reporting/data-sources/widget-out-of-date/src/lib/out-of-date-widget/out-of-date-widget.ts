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
import { SOURCE_CONNECTION_SCHEDULE_OPTIONS } from '@marketplace/entities/source-connection/model';
import {
  SourceConnectionLabel,
  SourceConnectionTitlePipe,
} from '@marketplace/entities/source-connection/ui';
import { DataSourcesStore } from '@marketplace/reporting/data-sources/data-access';
import { OutOfDateOptions, readOutOfDateOptions } from '../out-of-date-options';

/** Sources that have not loaded for the longest. */
@Component({
  selector: 'reporting-out-of-date-widget',
  imports: [
    ChoicePipe,
    DatePipe,
    EmptyState,
    ErrorMessage,
    Link,
    LoadingState,
    MarketLink,
    SourceConnectionLabel,
    SourceConnectionTitlePipe,
    Table,
    TableContainer,
    TextPipe,
  ],
  templateUrl: './out-of-date-widget.html',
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
    '[hidden]': `options.whenEmpty === 'hide' && ((sourceConnections.hasValue() && !sourceConnections.value().items.length))`,
  },
})
export class OutOfDateWidget {
  private readonly widget = injectWidget<OutOfDateOptions>();
  protected readonly label = this.widget.label;
  private readonly store = inject(DataSourcesStore);
  protected readonly options = readOutOfDateOptions(this.widget.options);
  protected readonly sourceConnections = this.store.list(() => ({
    sort: 'lastRunAt',
    filters: { status: 'connected' },
    pageSize: this.options.count,
  }));
  protected readonly scheduleOptions = SOURCE_CONNECTION_SCHEDULE_OPTIONS;
}
