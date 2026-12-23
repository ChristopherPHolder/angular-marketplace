import { Component, inject } from '@angular/core';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { Arrangement, Each } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { EmptyState } from '@marketplace/design-system/empty-state';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { TaskRow } from '@marketplace/entities/task/ui';
import { UnderwritingStore } from '@marketplace/insurance/underwriting/data-access';
import {
  WaitingRisksOptions,
  readWaitingRisksOptions,
} from '../waiting-risks-options';

/** Checks an underwriter has to do. */
@Component({
  selector: 'insurance-waiting-risks-widget',
  imports: [
    Arrangement,
    Each,
    EmptyState,
    ErrorMessage,
    LoadingState,
    TaskRow,
    TextPipe,
  ],
  templateUrl: './waiting-risks-widget.html',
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
    '[hidden]': `options.whenEmpty === 'hide' && ((tasks.hasValue() && !tasks.value().items.length))`,
  },
})
export class WaitingRisksWidget {
  private readonly widget = injectWidget<WaitingRisksOptions>();
  protected readonly label = this.widget.label;
  private readonly store = inject(UnderwritingStore);
  protected readonly options = readWaitingRisksOptions(this.widget.options);
  protected readonly tasks = this.store.list(() => ({
    sort: 'dueAt',
    filters: { status: 'open' },
    pageSize: this.options.count,
  }));
}
