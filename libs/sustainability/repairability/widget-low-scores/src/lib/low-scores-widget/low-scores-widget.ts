import { Component, inject } from '@angular/core';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { Arrangement, Each } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { EmptyState } from '@marketplace/design-system/empty-state';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { ItemRow } from '@marketplace/entities/item/ui';
import { RepairabilityStore } from '@marketplace/sustainability/repairability/data-access';
import { LowScoresOptions, readLowScoresOptions } from '../low-scores-options';

/** Items we know least about. */
@Component({
  selector: 'sustainability-low-scores-widget',
  imports: [
    Arrangement,
    Each,
    EmptyState,
    ErrorMessage,
    ItemRow,
    LoadingState,
    TextPipe,
  ],
  templateUrl: './low-scores-widget.html',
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
    '[hidden]': `options.whenEmpty === 'hide' && ((items.hasValue() && !items.value().items.length))`,
  },
})
export class LowScoresWidget {
  private readonly widget = injectWidget<LowScoresOptions>();
  protected readonly label = this.widget.label;
  private readonly store = inject(RepairabilityStore);
  protected readonly options = readLowScoresOptions(this.widget.options);
  protected readonly items = this.store.items(() => ({
    sort: 'completeness',
    pageSize: this.options.count,
  }));
}
