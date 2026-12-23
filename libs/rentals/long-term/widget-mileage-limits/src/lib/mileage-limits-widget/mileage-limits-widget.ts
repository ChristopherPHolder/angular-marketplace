import { Component, inject } from '@angular/core';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { Arrangement, Each } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { EmptyState } from '@marketplace/design-system/empty-state';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { ContractRow } from '@marketplace/entities/contract/ui';
import { LongTermStore } from '@marketplace/rentals/long-term/data-access';
import {
  MileageLimitsOptions,
  readMileageLimitsOptions,
} from '../mileage-limits-options';

/** Contracts whose limits have to be watched. */
@Component({
  selector: 'rentals-mileage-limits-widget',
  imports: [
    Arrangement,
    ContractRow,
    Each,
    EmptyState,
    ErrorMessage,
    LoadingState,
    TextPipe,
  ],
  templateUrl: './mileage-limits-widget.html',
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
export class MileageLimitsWidget {
  private readonly widget = injectWidget<MileageLimitsOptions>();
  protected readonly label = this.widget.label;
  private readonly store = inject(LongTermStore);
  protected readonly options = readMileageLimitsOptions(this.widget.options);
  protected readonly contracts = this.store.list(() => ({
    sort: 'endsAt',
    filters: { status: 'signed' },
    pageSize: this.options.count,
  }));
}
