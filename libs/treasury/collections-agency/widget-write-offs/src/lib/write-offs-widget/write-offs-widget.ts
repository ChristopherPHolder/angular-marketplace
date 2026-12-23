import { Component, inject } from '@angular/core';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { Arrangement, Each } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { EmptyState } from '@marketplace/design-system/empty-state';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { InvoiceRow } from '@marketplace/entities/invoice/ui';
import { CollectionsAgencyStore } from '@marketplace/treasury/collections-agency/data-access';
import { WriteOffsOptions, readWriteOffsOptions } from '../write-offs-options';

/** Invoices that were cancelled. */
@Component({
  selector: 'treasury-write-offs-widget',
  imports: [
    Arrangement,
    Each,
    EmptyState,
    ErrorMessage,
    InvoiceRow,
    LoadingState,
    TextPipe,
  ],
  templateUrl: './write-offs-widget.html',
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
    '[hidden]': `options.whenEmpty === 'hide' && ((invoices.hasValue() && !invoices.value().items.length))`,
  },
})
export class WriteOffsWidget {
  private readonly widget = injectWidget<WriteOffsOptions>();
  protected readonly label = this.widget.label;
  private readonly store = inject(CollectionsAgencyStore);
  protected readonly options = readWriteOffsOptions(this.widget.options);
  protected readonly invoices = this.store.list(() => ({
    sort: '-issuedAt',
    filters: { status: 'cancelled' },
    pageSize: this.options.count,
  }));
}
