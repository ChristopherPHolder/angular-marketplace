import { Component, inject } from '@angular/core';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { Arrangement, Each } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { EmptyState } from '@marketplace/design-system/empty-state';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { MarketCard } from '@marketplace/entities/market/ui';
import { ExpansionStore } from '@marketplace/seller-relations/expansion/data-access';
import {
  BlockedExpansionsOptions,
  readBlockedExpansionsOptions,
} from '../blocked-expansions-options';

/** Markets sellers can’t reach yet. */
@Component({
  selector: 'seller-relations-blocked-expansions-widget',
  imports: [
    Arrangement,
    Each,
    EmptyState,
    ErrorMessage,
    LoadingState,
    MarketCard,
    TextPipe,
  ],
  templateUrl: './blocked-expansions-widget.html',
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
    '[hidden]': `options.whenEmpty === 'hide' && ((markets.hasValue() && !markets.value().items.length))`,
  },
})
export class BlockedExpansionsWidget {
  private readonly widget = injectWidget<BlockedExpansionsOptions>();
  protected readonly label = this.widget.label;
  private readonly store = inject(ExpansionStore);
  protected readonly options = readBlockedExpansionsOptions(
    this.widget.options,
  );
  protected readonly markets = this.store.list(() => ({
    sort: 'name',
    filters: { status: 'draft' },
    pageSize: this.options.count,
  }));
}
