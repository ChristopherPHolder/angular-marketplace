import { Component, inject } from '@angular/core';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { Arrangement, Each } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Session } from '@marketplace/core/session/util';
import { injectWidget } from '@marketplace/core/widgets/util';
import { EmptyState } from '@marketplace/design-system/empty-state';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { TaskRow } from '@marketplace/entities/task/ui';
import { TasksStore } from '@marketplace/staff/tasks/data-access';
import { MyTasksOptions, readMyTasksOptions } from '../my-tasks-options';

/** What somebody was asked to do, the most urgent first. */
@Component({
  selector: 'staff-my-tasks-widget',
  imports: [
    Arrangement,
    Each,
    EmptyState,
    ErrorMessage,
    LoadingState,
    TaskRow,
    TextPipe,
  ],
  templateUrl: './my-tasks-widget.html',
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
  `,
  host: {
    '[hidden]': `options.whenEmpty === 'hide' && ((tasks.hasValue() && !tasks.value().items.length))`,
  },
})
export class MyTasksWidget {
  private readonly widget = injectWidget<MyTasksOptions>();
  protected readonly label = this.widget.label;
  private readonly store = inject(TasksStore);
  private readonly session = inject(Session);
  protected readonly options = readMyTasksOptions(this.widget.options);
  protected readonly tasks = this.store.list(() => ({
    sort: 'dueAt',
    filters: { status: 'open', assigneeId: this.session.user()?.id ?? '' },
    pageSize: this.options.count,
  }));
}
