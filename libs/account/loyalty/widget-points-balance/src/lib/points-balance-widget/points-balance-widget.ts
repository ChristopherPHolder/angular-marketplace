import { Component, inject } from '@angular/core';
import { Points } from '@marketplace/account/loyalty/data-access';
import { LevelProgress } from '@marketplace/account/loyalty/ui';
import { NumberPipe, TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { Icon } from '@marketplace/design-system/icon';
import { Link } from '@marketplace/design-system/link';
import {
  PointsBalanceOptions,
  readPointsBalanceOptions,
} from '../points-balance-options';

/**
 * How many points somebody has. For visitors, and while nobody knows, there is
 * nothing: a missing number isn't worth a message.
 */
@Component({
  selector: 'account-points-balance-widget',
  imports: [Icon, LevelProgress, Link, MarketLink, NumberPipe, TextPipe],
  template: `
    @if (points.current(); as mine) {
      <a dsLink coreMarketLink="account/loyalty/rewards">
        <ds-icon name="gift" />
        {{
          '{points} points' | text: { points: (mine.ledger.balance | number) }
        }}
      </a>
      @if (options.look === 'card') {
        <account-level-progress [membership]="mine.membership" />
      }
    }
  `,
  styles: `
    :host {
      display: grid;
      gap: calc(var(--space) * 3);
    }
    a {
      display: inline-flex;
      align-items: center;
      gap: calc(var(--space) * 2);
      white-space: nowrap;
    }
  `,
})
export class PointsBalanceWidget {
  protected readonly points = inject(Points);
  protected readonly options = readPointsBalanceOptions(
    injectWidget<PointsBalanceOptions>().options,
  );
}
