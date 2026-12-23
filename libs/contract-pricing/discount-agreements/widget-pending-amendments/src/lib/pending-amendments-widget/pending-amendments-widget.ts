import { Component, inject } from '@angular/core';
import { DiscountAgreementsStore } from '@marketplace/contract-pricing/discount-agreements/data-access';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import {
  ChoicePipe,
  MoneyPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { EmptyState } from '@marketplace/design-system/empty-state';
import { Link } from '@marketplace/design-system/link';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { Table, TableContainer } from '@marketplace/design-system/table';
import { CONTRACT_KIND_OPTIONS } from '@marketplace/entities/contract/model';
import {
  ContractLabel,
  ContractTitlePipe,
} from '@marketplace/entities/contract/ui';
import {
  PendingAmendmentsOptions,
  readPendingAmendmentsOptions,
} from '../pending-amendments-options';

/** Amendments that wait for a signature. */
@Component({
  selector: 'contract-pricing-pending-amendments-widget',
  imports: [
    ChoicePipe,
    ContractLabel,
    ContractTitlePipe,
    EmptyState,
    ErrorMessage,
    Link,
    LoadingState,
    MarketLink,
    MoneyPipe,
    Table,
    TableContainer,
    TextPipe,
  ],
  templateUrl: './pending-amendments-widget.html',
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
export class PendingAmendmentsWidget {
  private readonly widget = injectWidget<PendingAmendmentsOptions>();
  protected readonly label = this.widget.label;
  private readonly store = inject(DiscountAgreementsStore);
  protected readonly options = readPendingAmendmentsOptions(
    this.widget.options,
  );
  protected readonly contracts = this.store.list(() => ({
    sort: 'startsAt',
    filters: { status: 'review' },
    pageSize: this.options.count,
  }));
  protected readonly kindOptions = CONTRACT_KIND_OPTIONS;
}
