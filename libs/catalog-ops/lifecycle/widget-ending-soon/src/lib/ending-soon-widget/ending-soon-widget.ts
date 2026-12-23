import { Component, inject } from '@angular/core';
import { LifecycleStore } from '@marketplace/catalog-ops/lifecycle/data-access';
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
  EndingSoonOptions,
  readEndingSoonOptions,
} from '../ending-soon-options';

/** What has to be wound down, soonest first. */
@Component({
  selector: 'catalog-ops-ending-soon-widget',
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
  templateUrl: './ending-soon-widget.html',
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
export class EndingSoonWidget {
  private readonly widget = injectWidget<EndingSoonOptions>();
  protected readonly label = this.widget.label;
  private readonly store = inject(LifecycleStore);
  protected readonly options = readEndingSoonOptions(this.widget.options);
  protected readonly tasks = this.store.tasks(() => ({
    sort: 'dueAt',
    filters: { status: 'open' },
    pageSize: this.options.count,
  }));
  protected readonly kindOptions = TASK_KIND_OPTIONS;
}
