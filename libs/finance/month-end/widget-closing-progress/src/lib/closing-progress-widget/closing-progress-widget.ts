import { Component, inject } from '@angular/core';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { EmptyState } from '@marketplace/design-system/empty-state';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { MonthEndStore } from '@marketplace/finance/month-end/data-access';
import {
  ClosingProgressOptions,
  readClosingProgressOptions,
} from '../closing-progress-options';
import { ClosingProgressView } from '../closing-progress-view/closing-progress-view';

/** The check of the month that is being done. */
@Component({
  selector: 'finance-closing-progress-widget',
  imports: [
    ClosingProgressView,
    EmptyState,
    ErrorMessage,
    LoadingState,
    TextPipe,
  ],
  template: `@if (tasks.hasValue()) {
      @if (!tasks.value().items.length) {
        <ds-empty-state
          [heading]="'Nothing is being checked' | text"
          [level]="3"
        />
      } @else {
        @if (!label) {
          <h2>{{ options.title | text }}</h2>
        }
        <finance-closing-progress-view [one]="tasks.value().items[0]" />
      }
    } @else if (tasks.error()) {
      <core-error-message
        message="We couldn’t load the tasks"
        (retry)="tasks.reload()"
      />
    } @else {
      <ds-loading-state like="card" [label]="'Loading' | text" />
    }`,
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
export class ClosingProgressWidget {
  private readonly widget = injectWidget<ClosingProgressOptions>();
  protected readonly label = this.widget.label;
  private readonly store = inject(MonthEndStore);
  protected readonly options = readClosingProgressOptions(this.widget.options);
  protected readonly tasks = this.store.list(() => ({
    sort: 'dueAt',
    filters: { kind: 'check' },
    pageSize: 1,
  }));
}
