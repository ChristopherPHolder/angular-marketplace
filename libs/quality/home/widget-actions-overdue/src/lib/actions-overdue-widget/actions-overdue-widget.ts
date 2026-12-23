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
import { TASK_KIND_OPTIONS } from '@marketplace/entities/task/model';
import { TaskLabel, TaskTitlePipe } from '@marketplace/entities/task/ui';
import { HomeStore } from '@marketplace/quality/home/data-access';
import {
  ActionsOverdueOptions,
  readActionsOverdueOptions,
} from '../actions-overdue-options';

/** Actions past their date. */
@Component({
  selector: 'quality-actions-overdue-widget',
  imports: [
    ChoicePipe,
    DatePipe,
    EmptyState,
    ErrorMessage,
    Link,
    LoadingState,
    MarketLink,
    Table,
    TableContainer,
    TaskLabel,
    TaskTitlePipe,
    TextPipe,
  ],
  templateUrl: './actions-overdue-widget.html',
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
export class ActionsOverdueWidget {
  private readonly widget = injectWidget<ActionsOverdueOptions>();
  protected readonly label = this.widget.label;
  private readonly store = inject(HomeStore);
  protected readonly options = readActionsOverdueOptions(this.widget.options);
  protected readonly tasks = this.store.list(() => ({
    sort: 'dueAt',
    filters: { status: 'doing' },
    pageSize: this.options.count,
  }));
  protected readonly kindOptions = TASK_KIND_OPTIONS;
}
