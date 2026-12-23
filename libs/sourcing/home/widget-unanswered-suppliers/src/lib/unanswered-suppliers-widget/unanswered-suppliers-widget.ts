import { Component, inject } from '@angular/core';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { Arrangement, Each } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { EmptyState } from '@marketplace/design-system/empty-state';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { SupplierRow } from '@marketplace/entities/supplier/ui';
import { HomeStore } from '@marketplace/sourcing/home/data-access';
import {
  UnansweredSuppliersOptions,
  readUnansweredSuppliersOptions,
} from '../unanswered-suppliers-options';

/** Invited suppliers who have not been approved or answered. */
@Component({
  selector: 'sourcing-unanswered-suppliers-widget',
  imports: [
    Arrangement,
    Each,
    EmptyState,
    ErrorMessage,
    LoadingState,
    SupplierRow,
    TextPipe,
  ],
  templateUrl: './unanswered-suppliers-widget.html',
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
    '[hidden]': `options.whenEmpty === 'hide' && ((suppliers.hasValue() && !suppliers.value().items.length))`,
  },
})
export class UnansweredSuppliersWidget {
  private readonly widget = injectWidget<UnansweredSuppliersOptions>();
  protected readonly label = this.widget.label;
  private readonly store = inject(HomeStore);
  protected readonly options = readUnansweredSuppliersOptions(
    this.widget.options,
  );
  protected readonly suppliers = this.store.suppliers(() => ({
    sort: 'name',
    filters: { status: 'proposed' },
    pageSize: this.options.count,
  }));
}
