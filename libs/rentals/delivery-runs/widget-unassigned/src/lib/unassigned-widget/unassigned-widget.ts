import { Component, inject } from '@angular/core';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { Arrangement, Each } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { EmptyState } from '@marketplace/design-system/empty-state';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { RentalRow } from '@marketplace/entities/rental/ui';
import { DeliveryRunsStore } from '@marketplace/rentals/delivery-runs/data-access';
import {
  UnassignedOptions,
  readUnassignedOptions,
} from '../unassigned-options';

/** Reserved rentals that still need to be brought. */
@Component({
  selector: 'rentals-unassigned-widget',
  imports: [
    Arrangement,
    Each,
    EmptyState,
    ErrorMessage,
    LoadingState,
    RentalRow,
    TextPipe,
  ],
  templateUrl: './unassigned-widget.html',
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
    '[hidden]': `options.whenEmpty === 'hide' && ((rentals.hasValue() && !rentals.value().items.length))`,
  },
})
export class UnassignedWidget {
  private readonly widget = injectWidget<UnassignedOptions>();
  protected readonly label = this.widget.label;
  private readonly store = inject(DeliveryRunsStore);
  protected readonly options = readUnassignedOptions(this.widget.options);
  protected readonly rentals = this.store.rentals(() => ({
    sort: 'from',
    filters: { status: 'reserved' },
    pageSize: this.options.count,
  }));
}
