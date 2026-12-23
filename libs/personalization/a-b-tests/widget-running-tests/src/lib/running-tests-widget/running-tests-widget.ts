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
import {
  ExperimentLabel,
  ExperimentTitlePipe,
} from '@marketplace/entities/experiment/ui';
import { ABTestsStore } from '@marketplace/personalization/a-b-tests/data-access';
import {
  RunningTestsOptions,
  readRunningTestsOptions,
} from '../running-tests-options';

/** Tests that are collecting right now. */
@Component({
  selector: 'personalization-running-tests-widget',
  imports: [
    DatePipe,
    EmptyState,
    ErrorMessage,
    ExperimentLabel,
    ExperimentTitlePipe,
    Link,
    LoadingState,
    MarketLink,
    NumberPipe,
    Table,
    TableContainer,
    TextPipe,
  ],
  templateUrl: './running-tests-widget.html',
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
    '[hidden]': `options.whenEmpty === 'hide' && ((experiments.hasValue() && !experiments.value().items.length))`,
  },
})
export class RunningTestsWidget {
  private readonly widget = injectWidget<RunningTestsOptions>();
  protected readonly label = this.widget.label;
  private readonly store = inject(ABTestsStore);
  protected readonly options = readRunningTestsOptions(this.widget.options);
  protected readonly experiments = this.store.list(() => ({
    filters: { status: 'running' },
    pageSize: this.options.count,
  }));
}
