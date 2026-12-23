import { Component, inject } from '@angular/core';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { Arrangement, Each } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { EmptyState } from '@marketplace/design-system/empty-state';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { RequisitionRow } from '@marketplace/entities/requisition/ui';
import { HomeStore } from '@marketplace/procurement/home/data-access';
import {
  WaitingForMeOptions,
  readWaitingForMeOptions,
} from '../waiting-for-me-options';

/** Requests that need an answer before anything is bought. */
@Component({
  selector: 'procurement-waiting-for-me-widget',
  imports: [
    Arrangement,
    Each,
    EmptyState,
    ErrorMessage,
    LoadingState,
    RequisitionRow,
    TextPipe,
  ],
  templateUrl: './waiting-for-me-widget.html',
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
    '[hidden]': `options.whenEmpty === 'hide' && ((requisitions.hasValue() && !requisitions.value().items.length))`,
  },
})
export class WaitingForMeWidget {
  private readonly widget = injectWidget<WaitingForMeOptions>();
  protected readonly label = this.widget.label;
  private readonly store = inject(HomeStore);
  protected readonly options = readWaitingForMeOptions(this.widget.options);
  protected readonly requisitions = this.store.list(() => ({
    sort: 'neededBy',
    filters: { status: 'waiting' },
    pageSize: this.options.count,
  }));
}
