import { Component, inject } from '@angular/core';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import {
  DatePipe,
  NumberPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { EmptyState } from '@marketplace/design-system/empty-state';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { Table, TableContainer } from '@marketplace/design-system/table';
import {
  ExperimentLabel,
  ExperimentTitlePipe,
} from '@marketplace/entities/experiment/ui';
import { HomeStore } from '@marketplace/personalization/home/data-access';
import { ConflictsOptions, readConflictsOptions } from '../conflicts-options';

/** Running tests that could disturb one another. */
@Component({
  selector: 'personalization-conflicts-widget',
  imports: [
    DatePipe,
    EmptyState,
    ErrorMessage,
    ExperimentLabel,
    ExperimentTitlePipe,
    LoadingState,
    NumberPipe,
    Table,
    TableContainer,
    TextPipe,
  ],
  templateUrl: './conflicts-widget.html',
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
export class ConflictsWidget {
  private readonly widget = injectWidget<ConflictsOptions>();
  protected readonly label = this.widget.label;
  private readonly store = inject(HomeStore);
  protected readonly options = readConflictsOptions(this.widget.options);
  protected readonly experiments = this.store.experiments(() => ({
    sort: '-share',
    filters: { status: 'running' },
    pageSize: this.options.count,
  }));
}
