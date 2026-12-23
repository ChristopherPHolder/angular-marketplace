import { Component, inject } from '@angular/core';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { EmptyState } from '@marketplace/design-system/empty-state';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { TaskRow } from '@marketplace/entities/task/ui';
import { TemplatesStore } from '@marketplace/projects/templates/data-access';
import {
  ChecklistsOptions,
  readChecklistsOptions,
} from '../checklists-options';

/** Tasks with steps to tick off. */
@Component({
  selector: 'projects-checklists-widget',
  imports: [EmptyState, ErrorMessage, LoadingState, TaskRow, TextPipe],
  templateUrl: './checklists-widget.html',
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
    .items {
      display: grid;
      gap: calc(var(--space) * 4);
      margin: 0;
      padding: 0;
      list-style: none;
    }
    .items {
      gap: 0;
      font-size: 0.875rem;
    }
    li {
      padding-block: calc(var(--space) * 2);
      border-block-end: 1px solid var(--color-border);
    }
  `,
  host: {
    '[hidden]': `options.whenEmpty === 'hide' && ((tasks.hasValue() && !tasks.value().items.length))`,
  },
})
export class ChecklistsWidget {
  private readonly widget = injectWidget<ChecklistsOptions>();
  protected readonly label = this.widget.label;
  private readonly store = inject(TemplatesStore);
  protected readonly options = readChecklistsOptions(this.widget.options);
  protected readonly tasks = this.store.tasks(() => ({
    sort: 'dueAt',
    filters: { status: 'open' },
    pageSize: this.options.count,
  }));
}
