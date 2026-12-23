import { Component, inject } from '@angular/core';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { Arrangement, Each } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { EmptyState } from '@marketplace/design-system/empty-state';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { RewardCard } from '@marketplace/entities/reward/ui';
import { CatalogOfRewardsStore } from '@marketplace/rewards/catalog-of-rewards/data-access';
import {
  MostWantedOptions,
  readMostWantedOptions,
} from '../most-wanted-options';

/** What members redeem most. */
@Component({
  selector: 'rewards-most-wanted-widget',
  imports: [
    Arrangement,
    Each,
    EmptyState,
    ErrorMessage,
    LoadingState,
    RewardCard,
    TextPipe,
  ],
  templateUrl: './most-wanted-widget.html',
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
    '[hidden]': `options.whenEmpty === 'hide' && ((rewards.hasValue() && !rewards.value().items.length))`,
  },
})
export class MostWantedWidget {
  private readonly widget = injectWidget<MostWantedOptions>();
  protected readonly label = this.widget.label;
  private readonly store = inject(CatalogOfRewardsStore);
  protected readonly options = readMostWantedOptions(this.widget.options);
  protected readonly rewards = this.store.list(() => ({
    sort: '-redeemed',
    filters: { status: 'offered' },
    pageSize: this.options.count,
  }));
}
