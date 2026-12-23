import { Component, inject } from '@angular/core';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { Arrangement, Each } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { EmptyState } from '@marketplace/design-system/empty-state';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { ContractRow } from '@marketplace/entities/contract/ui';
import { LoansStore } from '@marketplace/treasury/loans/data-access';
import { CovenantsOptions, readCovenantsOptions } from '../covenants-options';

/** Loan contracts that are in force. */
@Component({
  selector: 'treasury-covenants-widget',
  imports: [
    Arrangement,
    ContractRow,
    Each,
    EmptyState,
    ErrorMessage,
    LoadingState,
    TextPipe,
  ],
  templateUrl: './covenants-widget.html',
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
    '[hidden]': `options.whenEmpty === 'hide' && ((contracts.hasValue() && !contracts.value().items.length))`,
  },
})
export class CovenantsWidget {
  private readonly widget = injectWidget<CovenantsOptions>();
  protected readonly label = this.widget.label;
  private readonly store = inject(LoansStore);
  protected readonly options = readCovenantsOptions(this.widget.options);
  protected readonly contracts = this.store.list(() => ({
    sort: 'endsAt',
    filters: { status: 'signed' },
    pageSize: this.options.count,
  }));
}
