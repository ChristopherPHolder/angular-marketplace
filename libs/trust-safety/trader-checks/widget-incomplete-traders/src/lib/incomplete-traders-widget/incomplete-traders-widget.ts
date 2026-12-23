import { Component, inject } from '@angular/core';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { Arrangement, Each } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { EmptyState } from '@marketplace/design-system/empty-state';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { SellerCard } from '@marketplace/entities/seller/ui';
import { TraderChecksStore } from '@marketplace/trust-safety/trader-checks/data-access';
import {
  IncompleteTradersOptions,
  readIncompleteTradersOptions,
} from '../incomplete-traders-options';

/** Traders who still owe us details. */
@Component({
  selector: 'trust-safety-incomplete-traders-widget',
  imports: [
    Arrangement,
    Each,
    EmptyState,
    ErrorMessage,
    LoadingState,
    SellerCard,
    TextPipe,
  ],
  templateUrl: './incomplete-traders-widget.html',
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
    '[hidden]': `options.whenEmpty === 'hide' && ((sellers.hasValue() && !sellers.value().items.length))`,
  },
})
export class IncompleteTradersWidget {
  private readonly widget = injectWidget<IncompleteTradersOptions>();
  protected readonly label = this.widget.label;
  private readonly store = inject(TraderChecksStore);
  protected readonly options = readIncompleteTradersOptions(
    this.widget.options,
  );
  protected readonly sellers = this.store.list(() => ({
    filters: { status: 'pending' },
    pageSize: this.options.count,
  }));
}
