import { Component, inject } from '@angular/core';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import {
  ChoicePipe,
  MoneyPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { EmptyState } from '@marketplace/design-system/empty-state';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { Table, TableContainer } from '@marketplace/design-system/table';
import { CONTRACT_KIND_OPTIONS } from '@marketplace/entities/contract/model';
import {
  ContractLabel,
  ContractTitlePipe,
} from '@marketplace/entities/contract/ui';
import { VendorsOnProjectsStore } from '@marketplace/projects/vendors-on-projects/data-access';
import {
  UnpaidWorkOptions,
  readUnpaidWorkOptions,
} from '../unpaid-work-options';

/** Work that is agreed but not yet signed off. */
@Component({
  selector: 'projects-unpaid-work-widget',
  imports: [
    ChoicePipe,
    ContractLabel,
    ContractTitlePipe,
    EmptyState,
    ErrorMessage,
    LoadingState,
    MoneyPipe,
    Table,
    TableContainer,
    TextPipe,
  ],
  templateUrl: './unpaid-work-widget.html',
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
    '[hidden]': `options.whenEmpty === 'hide' && ((contracts.hasValue() && !contracts.value().items.length))`,
  },
})
export class UnpaidWorkWidget {
  private readonly widget = injectWidget<UnpaidWorkOptions>();
  protected readonly label = this.widget.label;
  private readonly store = inject(VendorsOnProjectsStore);
  protected readonly options = readUnpaidWorkOptions(this.widget.options);
  protected readonly contracts = this.store.contracts(() => ({
    sort: 'startsAt',
    filters: { status: 'review' },
    pageSize: this.options.count,
  }));
  protected readonly kindOptions = CONTRACT_KIND_OPTIONS;
}
