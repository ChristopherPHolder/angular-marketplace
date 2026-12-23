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
  NewRewardsOptions,
  readNewRewardsOptions,
} from '../new-rewards-options';

/** Rewards waiting to be offered. */
@Component({
  selector: 'rewards-new-rewards-widget',
  imports: [
    Arrangement,
    Each,
    EmptyState,
    ErrorMessage,
    LoadingState,
    RewardCard,
    TextPipe,
  ],
  templateUrl: './new-rewards-widget.html',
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
export class NewRewardsWidget {
  private readonly widget = injectWidget<NewRewardsOptions>();
  protected readonly label = this.widget.label;
  private readonly store = inject(CatalogOfRewardsStore);
  protected readonly options = readNewRewardsOptions(this.widget.options);
  protected readonly rewards = this.store.list(() => ({
    sort: 'points',
    filters: { status: 'draft' },
    pageSize: this.options.count,
  }));
}
