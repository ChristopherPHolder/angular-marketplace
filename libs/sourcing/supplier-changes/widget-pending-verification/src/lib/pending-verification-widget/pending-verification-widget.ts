import { Component, inject } from '@angular/core';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { Arrangement, Each } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { EmptyState } from '@marketplace/design-system/empty-state';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { TaskRow } from '@marketplace/entities/task/ui';
import { SupplierChangesStore } from '@marketplace/sourcing/supplier-changes/data-access';
import {
  PendingVerificationOptions,
  readPendingVerificationOptions,
} from '../pending-verification-options';

/** Changes of master data that wait for a check. */
@Component({
  selector: 'sourcing-pending-verification-widget',
  imports: [
    Arrangement,
    Each,
    EmptyState,
    ErrorMessage,
    LoadingState,
    TaskRow,
    TextPipe,
  ],
  templateUrl: './pending-verification-widget.html',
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
export class PendingVerificationWidget {
  private readonly widget = injectWidget<PendingVerificationOptions>();
  protected readonly label = this.widget.label;
  private readonly store = inject(SupplierChangesStore);
  protected readonly options = readPendingVerificationOptions(
    this.widget.options,
  );
  protected readonly tasks = this.store.tasks(() => ({
    sort: 'dueAt',
    filters: { status: 'open' },
    pageSize: this.options.count,
  }));
}
