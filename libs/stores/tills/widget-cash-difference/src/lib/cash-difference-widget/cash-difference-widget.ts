import { Component, inject } from '@angular/core';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { Arrangement, Each } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { EmptyState } from '@marketplace/design-system/empty-state';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { TillRow } from '@marketplace/entities/till/ui';
import { TillsStore } from '@marketplace/stores/tills/data-access';
import {
  CashDifferenceOptions,
  readCashDifferenceOptions,
} from '../cash-difference-options';

/** The tills, and what is in them. */
@Component({
  selector: 'stores-cash-difference-widget',
  imports: [
    Arrangement,
    Each,
    EmptyState,
    ErrorMessage,
    LoadingState,
    TextPipe,
    TillRow,
  ],
  templateUrl: './cash-difference-widget.html',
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
    '[hidden]': `options.whenEmpty === 'hide' && ((tills.hasValue() && !tills.value().items.length))`,
  },
})
export class CashDifferenceWidget {
  private readonly widget = injectWidget<CashDifferenceOptions>();
  protected readonly label = this.widget.label;
  private readonly store = inject(TillsStore);
  protected readonly options = readCashDifferenceOptions(this.widget.options);
  protected readonly tills = this.store.list(() => ({
    pageSize: this.options.count,
  }));
}
