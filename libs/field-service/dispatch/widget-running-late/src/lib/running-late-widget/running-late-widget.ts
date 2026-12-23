import { Component, inject } from '@angular/core';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import {
  DatePipe,
  NumberPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { EmptyState } from '@marketplace/design-system/empty-state';
import { Link } from '@marketplace/design-system/link';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { Table, TableContainer } from '@marketplace/design-system/table';
import { RouteLabel, RouteTitlePipe } from '@marketplace/entities/route/ui';
import { DispatchStore } from '@marketplace/field-service/dispatch/data-access';
import {
  RunningLateOptions,
  readRunningLateOptions,
} from '../running-late-options';

/** Tours that are being driven. */
@Component({
  selector: 'field-service-running-late-widget',
  imports: [
    DatePipe,
    EmptyState,
    ErrorMessage,
    Link,
    LoadingState,
    MarketLink,
    NumberPipe,
    RouteLabel,
    RouteTitlePipe,
    Table,
    TableContainer,
    TextPipe,
  ],
  templateUrl: './running-late-widget.html',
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
    '[hidden]': `options.whenEmpty === 'hide' && ((routes.hasValue() && !routes.value().items.length))`,
  },
})
export class RunningLateWidget {
  private readonly widget = injectWidget<RunningLateOptions>();
  protected readonly label = this.widget.label;
  private readonly store = inject(DispatchStore);
  protected readonly options = readRunningLateOptions(this.widget.options);
  protected readonly routes = this.store.list(() => ({
    sort: '-startsAt',
    filters: { status: 'driving' },
    pageSize: this.options.count,
  }));
}
