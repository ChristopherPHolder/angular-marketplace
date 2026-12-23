import { Component, inject } from '@angular/core';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { Arrangement, Each } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { EmptyState } from '@marketplace/design-system/empty-state';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { TaskRow } from '@marketplace/entities/task/ui';
import { HandoversStore } from '@marketplace/rentals/handovers/data-access';
import {
  UnsignedHandoversOptions,
  readUnsignedHandoversOptions,
} from '../unsigned-handovers-options';

/** Handovers that still wait for a signature. */
@Component({
  selector: 'rentals-unsigned-handovers-widget',
  imports: [
    Arrangement,
    Each,
    EmptyState,
    ErrorMessage,
    LoadingState,
    TaskRow,
    TextPipe,
  ],
  templateUrl: './unsigned-handovers-widget.html',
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
export class UnsignedHandoversWidget {
  private readonly widget = injectWidget<UnsignedHandoversOptions>();
  protected readonly label = this.widget.label;
  private readonly store = inject(HandoversStore);
  protected readonly options = readUnsignedHandoversOptions(
    this.widget.options,
  );
  protected readonly tasks = this.store.tasks(() => ({
    sort: 'dueAt',
    filters: { status: 'waiting' },
    pageSize: this.options.count,
  }));
}
