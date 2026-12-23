import { Component, inject } from '@angular/core';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { Arrangement, Each } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { EmptyState } from '@marketplace/design-system/empty-state';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { TaskRow } from '@marketplace/entities/task/ui';
import { ReceivingStore } from '@marketplace/returns-center/receiving/data-access';
import { DockQueueOptions, readDockQueueOptions } from '../dock-queue-options';

/** Parcels to unpack, the first first. */
@Component({
  selector: 'returns-center-dock-queue-widget',
  imports: [
    Arrangement,
    Each,
    EmptyState,
    ErrorMessage,
    LoadingState,
    TaskRow,
    TextPipe,
  ],
  templateUrl: './dock-queue-widget.html',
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
export class DockQueueWidget {
  private readonly widget = injectWidget<DockQueueOptions>();
  protected readonly label = this.widget.label;
  private readonly store = inject(ReceivingStore);
  protected readonly options = readDockQueueOptions(this.widget.options);
  protected readonly tasks = this.store.tasks(() => ({
    sort: 'createdAt',
    filters: { status: 'open' },
    pageSize: this.options.count,
  }));
}
