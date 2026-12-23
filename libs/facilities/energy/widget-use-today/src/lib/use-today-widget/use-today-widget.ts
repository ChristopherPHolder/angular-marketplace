import { Component, inject } from '@angular/core';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import {
  ChoicePipe,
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
import { METRIC_GROUP_OPTIONS } from '@marketplace/entities/metric/model';
import { MetricTitlePipe } from '@marketplace/entities/metric/ui';
import { EnergyStore } from '@marketplace/facilities/energy/data-access';
import { UseTodayOptions, readUseTodayOptions } from '../use-today-options';

/** The meters and what they say. */
@Component({
  selector: 'facilities-use-today-widget',
  imports: [
    ChoicePipe,
    DatePipe,
    EmptyState,
    ErrorMessage,
    Link,
    LoadingState,
    MarketLink,
    MetricTitlePipe,
    NumberPipe,
    Table,
    TableContainer,
    TextPipe,
  ],
  templateUrl: './use-today-widget.html',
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
    '[hidden]': `options.whenEmpty === 'hide' && ((metrics.hasValue() && !metrics.value().items.length))`,
  },
})
export class UseTodayWidget {
  private readonly widget = injectWidget<UseTodayOptions>();
  protected readonly label = this.widget.label;
  private readonly store = inject(EnergyStore);
  protected readonly options = readUseTodayOptions(this.widget.options);
  protected readonly metrics = this.store.list(() => ({
    sort: '-measuredAt',
    pageSize: this.options.count,
  }));
  protected readonly groupOptions = METRIC_GROUP_OPTIONS;
}
