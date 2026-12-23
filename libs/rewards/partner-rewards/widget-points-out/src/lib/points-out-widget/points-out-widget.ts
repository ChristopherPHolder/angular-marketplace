import { Component, inject } from '@angular/core';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { Arrangement, Each } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { EmptyState } from '@marketplace/design-system/empty-state';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { RewardRow } from '@marketplace/entities/reward/ui';
import { PartnerRewardsStore } from '@marketplace/rewards/partner-rewards/data-access';
import { PointsOutOptions, readPointsOutOptions } from '../points-out-options';

/** What partners give for points. */
@Component({
  selector: 'rewards-points-out-widget',
  imports: [
    Arrangement,
    Each,
    EmptyState,
    ErrorMessage,
    LoadingState,
    RewardRow,
    TextPipe,
  ],
  templateUrl: './points-out-widget.html',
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
export class PointsOutWidget {
  private readonly widget = injectWidget<PointsOutOptions>();
  protected readonly label = this.widget.label;
  private readonly store = inject(PartnerRewardsStore);
  protected readonly options = readPointsOutOptions(this.widget.options);
  protected readonly rewards = this.store.rewards(() => ({
    sort: '-points',
    filters: { status: 'offered' },
    pageSize: this.options.count,
  }));
}
