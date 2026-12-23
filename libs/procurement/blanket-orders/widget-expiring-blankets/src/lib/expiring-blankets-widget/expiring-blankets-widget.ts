import { Component, inject } from '@angular/core';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { Arrangement, Each } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { EmptyState } from '@marketplace/design-system/empty-state';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { ContractRow } from '@marketplace/entities/contract/ui';
import { BlanketOrdersStore } from '@marketplace/procurement/blanket-orders/data-access';
import {
  ExpiringBlanketsOptions,
  readExpiringBlanketsOptions,
} from '../expiring-blankets-options';

/** Agreements to extend before they run out. */
@Component({
  selector: 'procurement-expiring-blankets-widget',
  imports: [
    Arrangement,
    ContractRow,
    Each,
    EmptyState,
    ErrorMessage,
    LoadingState,
    TextPipe,
  ],
  templateUrl: './expiring-blankets-widget.html',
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
export class ExpiringBlanketsWidget {
  private readonly widget = injectWidget<ExpiringBlanketsOptions>();
  protected readonly label = this.widget.label;
  private readonly store = inject(BlanketOrdersStore);
  protected readonly options = readExpiringBlanketsOptions(this.widget.options);
  protected readonly contracts = this.store.contracts(() => ({
    sort: 'endsAt',
    filters: { status: 'signed' },
    pageSize: this.options.count,
  }));
}
