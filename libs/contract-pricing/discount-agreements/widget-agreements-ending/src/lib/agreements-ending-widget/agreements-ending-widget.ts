import { Component, inject } from '@angular/core';
import { DiscountAgreementsStore } from '@marketplace/contract-pricing/discount-agreements/data-access';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { Arrangement, Each } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { EmptyState } from '@marketplace/design-system/empty-state';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { ContractRow } from '@marketplace/entities/contract/ui';
import {
  AgreementsEndingOptions,
  readAgreementsEndingOptions,
} from '../agreements-ending-options';

/** Discount agreements to renew or let go. */
@Component({
  selector: 'contract-pricing-agreements-ending-widget',
  imports: [
    Arrangement,
    ContractRow,
    Each,
    EmptyState,
    ErrorMessage,
    LoadingState,
    TextPipe,
  ],
  templateUrl: './agreements-ending-widget.html',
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
export class AgreementsEndingWidget {
  private readonly widget = injectWidget<AgreementsEndingOptions>();
  protected readonly label = this.widget.label;
  private readonly store = inject(DiscountAgreementsStore);
  protected readonly options = readAgreementsEndingOptions(this.widget.options);
  protected readonly contracts = this.store.list(() => ({
    sort: 'endsAt',
    filters: { status: 'signed' },
    pageSize: this.options.count,
  }));
}
