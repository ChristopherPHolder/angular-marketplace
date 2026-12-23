import { Component, inject } from '@angular/core';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import {
  ChoicePipe,
  DatePipe,
  NumberPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { EmptyState } from '@marketplace/design-system/empty-state';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { Table, TableContainer } from '@marketplace/design-system/table';
import { METRIC_GROUP_OPTIONS } from '@marketplace/entities/metric/model';
import { MetricTitlePipe } from '@marketplace/entities/metric/ui';
import { HomeStore } from '@marketplace/sustainability/home/data-access';
import {
  EmissionsTrendOptions,
  readEmissionsTrendOptions,
} from '../emissions-trend-options';

/** The latest measurements. */
@Component({
  selector: 'sustainability-emissions-trend-widget',
  imports: [
    ChoicePipe,
    DatePipe,
    EmptyState,
    ErrorMessage,
    LoadingState,
    MetricTitlePipe,
    NumberPipe,
    Table,
    TableContainer,
    TextPipe,
  ],
  templateUrl: './emissions-trend-widget.html',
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
export class EmissionsTrendWidget {
  private readonly widget = injectWidget<EmissionsTrendOptions>();
  protected readonly label = this.widget.label;
  private readonly store = inject(HomeStore);
  protected readonly options = readEmissionsTrendOptions(this.widget.options);
  protected readonly metrics = this.store.metrics(() => ({
    sort: '-measuredAt',
    pageSize: this.options.count,
  }));
  protected readonly groupOptions = METRIC_GROUP_OPTIONS;
}
