import { Component, inject } from '@angular/core';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { Arrangement, Each } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { EmptyState } from '@marketplace/design-system/empty-state';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { RentalRow } from '@marketplace/entities/rental/ui';
import { AssetReturnsStore } from '@marketplace/rentals/asset-returns/data-access';
import {
  ArrivingBackOptions,
  readArrivingBackOptions,
} from '../arriving-back-options';

/** What will be returned next. */
@Component({
  selector: 'rentals-arriving-back-widget',
  imports: [
    Arrangement,
    Each,
    EmptyState,
    ErrorMessage,
    LoadingState,
    RentalRow,
    TextPipe,
  ],
  templateUrl: './arriving-back-widget.html',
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
export class ArrivingBackWidget {
  private readonly widget = injectWidget<ArrivingBackOptions>();
  protected readonly label = this.widget.label;
  private readonly store = inject(AssetReturnsStore);
  protected readonly options = readArrivingBackOptions(this.widget.options);
  protected readonly rentals = this.store.list(() => ({
    sort: 'until',
    filters: { status: 'out' },
    pageSize: this.options.count,
  }));
}
