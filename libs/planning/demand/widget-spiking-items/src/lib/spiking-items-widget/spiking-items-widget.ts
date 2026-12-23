import { Component, inject } from '@angular/core';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { Arrangement, Each } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { EmptyState } from '@marketplace/design-system/empty-state';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { ItemRow } from '@marketplace/entities/item/ui';
import { DemandStore } from '@marketplace/planning/demand/data-access';
import {
  SpikingItemsOptions,
  readSpikingItemsOptions,
} from '../spiking-items-options';

/** Approved items whose demand is on the move. */
@Component({
  selector: 'planning-spiking-items-widget',
  imports: [
    Arrangement,
    Each,
    EmptyState,
    ErrorMessage,
    ItemRow,
    LoadingState,
    TextPipe,
  ],
  templateUrl: './spiking-items-widget.html',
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
export class SpikingItemsWidget {
  private readonly widget = injectWidget<SpikingItemsOptions>();
  protected readonly label = this.widget.label;
  private readonly store = inject(DemandStore);
  protected readonly options = readSpikingItemsOptions(this.widget.options);
  protected readonly items = this.store.items(() => ({
    sort: '-updatedAt',
    filters: { status: 'approved' },
    pageSize: this.options.count,
  }));
}
