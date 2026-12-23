import { Component, inject } from '@angular/core';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { Arrangement, Each } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { EmptyState } from '@marketplace/design-system/empty-state';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { RepairRow } from '@marketplace/entities/repair/ui';
import { IntakeStore } from '@marketplace/repairs/intake/data-access';
import {
  WaitingItemsOptions,
  readWaitingItemsOptions,
} from '../waiting-items-options';

/** What was taken in and nobody has looked at yet, the oldest first. */
@Component({
  selector: 'repairs-waiting-items-widget',
  imports: [
    Arrangement,
    Each,
    EmptyState,
    ErrorMessage,
    LoadingState,
    RepairRow,
    TextPipe,
  ],
  templateUrl: './waiting-items-widget.html',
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
    '[hidden]': `options.whenEmpty === 'hide' && ((repairs.hasValue() && !repairs.value().items.length))`,
  },
})
export class WaitingItemsWidget {
  private readonly widget = injectWidget<WaitingItemsOptions>();
  protected readonly label = this.widget.label;
  private readonly store = inject(IntakeStore);
  protected readonly options = readWaitingItemsOptions(this.widget.options);
  protected readonly repairs = this.store.list(() => ({
    sort: 'receivedAt',
    filters: { status: 'received' },
    pageSize: this.options.count,
  }));
}
