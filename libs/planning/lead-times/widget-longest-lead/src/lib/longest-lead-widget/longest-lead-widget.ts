import { Component, inject } from '@angular/core';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import {
  DatePipe,
  MoneyPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { EmptyState } from '@marketplace/design-system/empty-state';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { Table, TableContainer } from '@marketplace/design-system/table';
import {
  SupplierLabel,
  SupplierTitlePipe,
} from '@marketplace/entities/supplier/ui';
import { LeadTimesStore } from '@marketplace/planning/lead-times/data-access';
import {
  LongestLeadOptions,
  readLongestLeadOptions,
} from '../longest-lead-options';

/** Suppliers who take longest to deliver. */
@Component({
  selector: 'planning-longest-lead-widget',
  imports: [
    DatePipe,
    EmptyState,
    ErrorMessage,
    LoadingState,
    MoneyPipe,
    SupplierLabel,
    SupplierTitlePipe,
    Table,
    TableContainer,
    TextPipe,
  ],
  templateUrl: './longest-lead-widget.html',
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
    tbody th {
      font-weight: 600;
      text-align: start;
    }
  `,
  host: {
    '[hidden]': `options.whenEmpty === 'hide' && ((suppliers.hasValue() && !suppliers.value().items.length))`,
  },
})
export class LongestLeadWidget {
  private readonly widget = injectWidget<LongestLeadOptions>();
  protected readonly label = this.widget.label;
  private readonly store = inject(LeadTimesStore);
  protected readonly options = readLongestLeadOptions(this.widget.options);
  protected readonly suppliers = this.store.suppliers(() => ({
    sort: '-deliveryDays',
    pageSize: this.options.count,
  }));
}
