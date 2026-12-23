import { Component, inject } from '@angular/core';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { Arrangement, Each } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { EmptyState } from '@marketplace/design-system/empty-state';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { TaskRow } from '@marketplace/entities/task/ui';
import { CorrectiveActionsStore } from '@marketplace/quality/corrective-actions/data-access';
import {
  AwaitingVerificationOptions,
  readAwaitingVerificationOptions,
} from '../awaiting-verification-options';

/** Actions that wait to be checked. */
@Component({
  selector: 'quality-awaiting-verification-widget',
  imports: [
    Arrangement,
    Each,
    EmptyState,
    ErrorMessage,
    LoadingState,
    TaskRow,
    TextPipe,
  ],
  templateUrl: './awaiting-verification-widget.html',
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
export class AwaitingVerificationWidget {
  private readonly widget = injectWidget<AwaitingVerificationOptions>();
  protected readonly label = this.widget.label;
  private readonly store = inject(CorrectiveActionsStore);
  protected readonly options = readAwaitingVerificationOptions(
    this.widget.options,
  );
  protected readonly tasks = this.store.list(() => ({
    sort: 'dueAt',
    filters: { status: 'waiting' },
    pageSize: this.options.count,
  }));
}
