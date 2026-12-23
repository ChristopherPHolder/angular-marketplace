import { Component, inject } from '@angular/core';
import { TodayStore } from '@marketplace/compliance/today/data-access';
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
import { TASK_KIND_OPTIONS } from '@marketplace/entities/task/model';
import { TaskLabel, TaskTitlePipe } from '@marketplace/entities/task/ui';
import {
  OpenDutiesOptions,
  readOpenDutiesOptions,
} from '../open-duties-options';

/** What has to be done to stay within the rules, the most urgent first. */
@Component({
  selector: 'compliance-open-duties-widget',
  imports: [
    ChoicePipe,
    DatePipe,
    EmptyState,
    ErrorMessage,
    LoadingState,
    Table,
    TableContainer,
    TaskLabel,
    TaskTitlePipe,
    TextPipe,
  ],
  templateUrl: './open-duties-widget.html',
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
    '[hidden]': `options.whenEmpty === 'hide' && ((tasks.hasValue() && !tasks.value().items.length))`,
  },
})
export class OpenDutiesWidget {
  private readonly widget = injectWidget<OpenDutiesOptions>();
  protected readonly label = this.widget.label;
  private readonly store = inject(TodayStore);
  protected readonly options = readOpenDutiesOptions(this.widget.options);
  protected readonly tasks = this.store.list(() => ({
    sort: 'dueAt',
    filters: { status: 'open' },
    pageSize: this.options.count,
  }));
  protected readonly kindOptions = TASK_KIND_OPTIONS;
}
