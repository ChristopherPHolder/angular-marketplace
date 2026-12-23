import { Component, inject } from '@angular/core';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { Arrangement, Each } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { EmptyState } from '@marketplace/design-system/empty-state';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { SupplierRow } from '@marketplace/entities/supplier/ui';
import { SupplierCollaborationStore } from '@marketplace/planning/supplier-collaboration/data-access';
import {
  CapacityWarningsOptions,
  readCapacityWarningsOptions,
} from '../capacity-warnings-options';

/** Suppliers that are paused for now. */
@Component({
  selector: 'planning-capacity-warnings-widget',
  imports: [
    Arrangement,
    Each,
    EmptyState,
    ErrorMessage,
    LoadingState,
    SupplierRow,
    TextPipe,
  ],
  templateUrl: './capacity-warnings-widget.html',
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
export class CapacityWarningsWidget {
  private readonly widget = injectWidget<CapacityWarningsOptions>();
  protected readonly label = this.widget.label;
  private readonly store = inject(SupplierCollaborationStore);
  protected readonly options = readCapacityWarningsOptions(this.widget.options);
  protected readonly suppliers = this.store.list(() => ({
    sort: 'name',
    filters: { status: 'paused' },
    pageSize: this.options.count,
  }));
}
