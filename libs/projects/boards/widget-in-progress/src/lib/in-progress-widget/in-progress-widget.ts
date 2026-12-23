import { Component, inject } from '@angular/core';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { Arrangement, Each } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { EmptyState } from '@marketplace/design-system/empty-state';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { TaskCard } from '@marketplace/entities/task/ui';
import { BoardsStore } from '@marketplace/projects/boards/data-access';
import {
  InProgressOptions,
  readInProgressOptions,
} from '../in-progress-options';

/** What is being worked on right now. */
@Component({
  selector: 'projects-in-progress-widget',
  imports: [
    Arrangement,
    Each,
    EmptyState,
    ErrorMessage,
    LoadingState,
    TaskCard,
    TextPipe,
  ],
  templateUrl: './in-progress-widget.html',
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
export class InProgressWidget {
  private readonly widget = injectWidget<InProgressOptions>();
  protected readonly label = this.widget.label;
  private readonly store = inject(BoardsStore);
  protected readonly options = readInProgressOptions(this.widget.options);
  protected readonly tasks = this.store.list(() => ({
    sort: 'dueAt',
    filters: { status: 'doing' },
    pageSize: this.options.count,
  }));
}
