import { Component, inject } from '@angular/core';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { Arrangement, Each } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { EmptyState } from '@marketplace/design-system/empty-state';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { RecallRow } from '@marketplace/entities/recall/ui';
import { ProductRecallsStore } from '@marketplace/trust-safety/product-recalls/data-access';
import {
  BuyersToTellOptions,
  readBuyersToTellOptions,
} from '../buyers-to-tell-options';

/** Recalls whose buyers have not all heard yet. */
@Component({
  selector: 'trust-safety-buyers-to-tell-widget',
  imports: [
    Arrangement,
    Each,
    EmptyState,
    ErrorMessage,
    LoadingState,
    RecallRow,
    TextPipe,
  ],
  templateUrl: './buyers-to-tell-widget.html',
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
    '[hidden]': `options.whenEmpty === 'hide' && ((recalls.hasValue() && !recalls.value().items.length))`,
  },
})
export class BuyersToTellWidget {
  private readonly widget = injectWidget<BuyersToTellOptions>();
  protected readonly label = this.widget.label;
  private readonly store = inject(ProductRecallsStore);
  protected readonly options = readBuyersToTellOptions(this.widget.options);
  protected readonly recalls = this.store.list(() => ({
    sort: '-sold',
    filters: { status: 'open' },
    pageSize: this.options.count,
  }));
}
