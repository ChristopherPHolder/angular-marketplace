import { Component, inject } from '@angular/core';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import {
  ChoicePipe,
  DatePipe,
  TextPipe,
} from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { EmptyState } from '@marketplace/design-system/empty-state';
import { Link } from '@marketplace/design-system/link';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { Table, TableContainer } from '@marketplace/design-system/table';
import { REWARD_KIND_OPTIONS } from '@marketplace/entities/reward/model';
import { RewardLabel, RewardTitlePipe } from '@marketplace/entities/reward/ui';
import { CatalogOfRewardsStore } from '@marketplace/rewards/catalog-of-rewards/data-access';
import {
  StockOfRewardsOptions,
  readStockOfRewardsOptions,
} from '../stock-of-rewards-options';

/** Rewards with little left. */
@Component({
  selector: 'rewards-stock-of-rewards-widget',
  imports: [
    ChoicePipe,
    DatePipe,
    EmptyState,
    ErrorMessage,
    Link,
    LoadingState,
    MarketLink,
    RewardLabel,
    RewardTitlePipe,
    Table,
    TableContainer,
    TextPipe,
  ],
  templateUrl: './stock-of-rewards-widget.html',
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
    tbody th {
      font-weight: 600;
      text-align: start;
    }
  `,
  host: {
    '[hidden]': `options.whenEmpty === 'hide' && ((rewards.hasValue() && !rewards.value().items.length))`,
  },
})
export class StockOfRewardsWidget {
  private readonly widget = injectWidget<StockOfRewardsOptions>();
  protected readonly label = this.widget.label;
  private readonly store = inject(CatalogOfRewardsStore);
  protected readonly options = readStockOfRewardsOptions(this.widget.options);
  protected readonly rewards = this.store.list(() => ({
    sort: 'stock',
    filters: { status: 'offered' },
    pageSize: this.options.count,
  }));
  protected readonly kindOptions = REWARD_KIND_OPTIONS;
}
