import { Component, inject } from '@angular/core';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { Arrangement, Each } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { EmptyState } from '@marketplace/design-system/empty-state';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { TaskRow } from '@marketplace/entities/task/ui';
import { PeakReadinessStore } from '@marketplace/fulfilment/peak-readiness/data-access';
import {
  OpenActionsOptions,
  readOpenActionsOptions,
} from '../open-actions-options';

/** What has to be done before the peak. */
@Component({
  selector: 'fulfilment-open-actions-widget',
  imports: [
    Arrangement,
    Each,
    EmptyState,
    ErrorMessage,
    LoadingState,
    TaskRow,
    TextPipe,
  ],
  templateUrl: './open-actions-widget.html',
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
export class OpenActionsWidget {
  private readonly widget = injectWidget<OpenActionsOptions>();
  protected readonly label = this.widget.label;
  private readonly store = inject(PeakReadinessStore);
  protected readonly options = readOpenActionsOptions(this.widget.options);
  protected readonly tasks = this.store.tasks(() => ({
    sort: 'dueAt',
    filters: { status: 'open' },
    pageSize: this.options.count,
  }));
}
