import { Component, inject } from '@angular/core';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { Arrangement, Each } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { HomeStore } from '@marketplace/cross-border/home/data-access';
import { EmptyState } from '@marketplace/design-system/empty-state';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { MarketCard } from '@marketplace/entities/market/ui';
import {
  NewRestrictionsOptions,
  readNewRestrictionsOptions,
} from '../new-restrictions-options';

/** Countries where selling is limited for now. */
@Component({
  selector: 'cross-border-new-restrictions-widget',
  imports: [
    Arrangement,
    Each,
    EmptyState,
    ErrorMessage,
    LoadingState,
    MarketCard,
    TextPipe,
  ],
  templateUrl: './new-restrictions-widget.html',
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
export class NewRestrictionsWidget {
  private readonly widget = injectWidget<NewRestrictionsOptions>();
  protected readonly label = this.widget.label;
  private readonly store = inject(HomeStore);
  protected readonly options = readNewRestrictionsOptions(this.widget.options);
  protected readonly markets = this.store.list(() => ({
    sort: 'name',
    filters: { status: 'maintenance' },
    pageSize: this.options.count,
  }));
}
