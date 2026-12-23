import { Component, inject } from '@angular/core';
import { FeedsStore } from '@marketplace/catalog-ops/feeds/data-access';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import {
  ChoicePipe,
  DatePipe,
  TextPipe,
} from '@marketplace/core/localization/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { EmptyState } from '@marketplace/design-system/empty-state';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { Table, TableContainer } from '@marketplace/design-system/table';
import { SOURCE_CONNECTION_SCHEDULE_OPTIONS } from '@marketplace/entities/source-connection/model';
import {
  SourceConnectionLabel,
  SourceConnectionTitlePipe,
} from '@marketplace/entities/source-connection/ui';
import {
  StaleFeedsOptions,
  readStaleFeedsOptions,
} from '../stale-feeds-options';

/** Connections that ran longest ago. */
@Component({
  selector: 'catalog-ops-stale-feeds-widget',
  imports: [
    ChoicePipe,
    DatePipe,
    EmptyState,
    ErrorMessage,
    LoadingState,
    SourceConnectionLabel,
    SourceConnectionTitlePipe,
    Table,
    TableContainer,
    TextPipe,
  ],
  templateUrl: './stale-feeds-widget.html',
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
export class StaleFeedsWidget {
  private readonly widget = injectWidget<StaleFeedsOptions>();
  protected readonly label = this.widget.label;
  private readonly store = inject(FeedsStore);
  protected readonly options = readStaleFeedsOptions(this.widget.options);
  protected readonly sourceConnections = this.store.list(() => ({
    sort: 'lastRunAt',
    filters: { status: 'connected' },
    pageSize: this.options.count,
  }));
  protected readonly scheduleOptions = SOURCE_CONNECTION_SCHEDULE_OPTIONS;
}
