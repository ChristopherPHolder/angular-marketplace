import { Component, inject } from '@angular/core';
import { ApprovalsStore } from '@marketplace/automation/approvals/data-access';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { Arrangement, Each } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { EmptyState } from '@marketplace/design-system/empty-state';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { TaskCard } from '@marketplace/entities/task/ui';
import {
  MyApprovalsOptions,
  readMyApprovalsOptions,
} from '../my-approvals-options';

/** What a workflow waits for somebody to decide. */
@Component({
  selector: 'automation-my-approvals-widget',
  imports: [
    Arrangement,
    Each,
    EmptyState,
    ErrorMessage,
    LoadingState,
    TaskCard,
    TextPipe,
  ],
  templateUrl: './my-approvals-widget.html',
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
export class MyApprovalsWidget {
  private readonly widget = injectWidget<MyApprovalsOptions>();
  protected readonly label = this.widget.label;
  private readonly store = inject(ApprovalsStore);
  protected readonly options = readMyApprovalsOptions(this.widget.options);
  protected readonly tasks = this.store.tasks(() => ({
    filters: { status: 'open' },
    pageSize: this.options.count,
  }));
}
