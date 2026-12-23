import { Component, inject } from '@angular/core';
import { PriceFloorsStore } from '@marketplace/contract-pricing/price-floors/data-access';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { Arrangement, Each } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { EmptyState } from '@marketplace/design-system/empty-state';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { BusinessRuleRow } from '@marketplace/entities/business-rule/ui';
import {
  ExceptionsWaitingOptions,
  readExceptionsWaitingOptions,
} from '../exceptions-waiting-options';

/** Rules still being tried out. */
@Component({
  selector: 'contract-pricing-exceptions-waiting-widget',
  imports: [
    Arrangement,
    BusinessRuleRow,
    Each,
    EmptyState,
    ErrorMessage,
    LoadingState,
    TextPipe,
  ],
  templateUrl: './exceptions-waiting-widget.html',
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
    '[hidden]': `options.whenEmpty === 'hide' && ((businessRules.hasValue() && !businessRules.value().items.length))`,
  },
})
export class ExceptionsWaitingWidget {
  private readonly widget = injectWidget<ExceptionsWaitingOptions>();
  protected readonly label = this.widget.label;
  private readonly store = inject(PriceFloorsStore);
  protected readonly options = readExceptionsWaitingOptions(
    this.widget.options,
  );
  protected readonly businessRules = this.store.list(() => ({
    sort: 'priority',
    filters: { status: 'testing' },
    pageSize: this.options.count,
  }));
}
