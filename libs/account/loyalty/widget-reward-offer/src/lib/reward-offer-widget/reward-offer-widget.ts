import { Component, computed, inject } from '@angular/core';
import { Points } from '@marketplace/account/loyalty/data-access';
import { NumberPipe, TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { Link } from '@marketplace/design-system/link';
import { Progress } from '@marketplace/design-system/progress';
import { closestReward } from '../closest-reward';
import {
  RewardOfferOptions,
  readRewardOfferOptions,
} from '../reward-offer-options';

/** One reward, and how far it is. Nothing for visitors. */
@Component({
  selector: 'account-reward-offer-widget',
  imports: [Link, MarketLink, NumberPipe, Progress, TextPipe],
  template: `
    @if (offer(); as offer) {
      <h2>{{ options.title | text }}</h2>
      <p>{{ offer.name | text }}</p>
      <ds-progress
        [value]="offer.has"
        [max]="offer.points"
        [label]="offer.name | text"
        [valueText]="
          '{done} of {all}'
            | text
              : {
                  done: (offer.has | number),
                  all: (offer.points | number),
                }
        "
      />
      <a dsLink coreMarketLink="account/loyalty/rewards">{{
        (offer.missing ? 'See all rewards' : 'Take it') | text
      }}</a>
      @if (offer.missing) {
        <small>{{
          '{points} more points and it’s yours'
            | text: { points: (offer.missing | number) }
        }}</small>
      }
    }
  `,
  styles: `
    :host:not(:empty) {
      display: grid;
      gap: calc(var(--space) * 2);
    }
    h2 {
      margin: 0;
      font: 600 1.125rem / 1.3 var(--font-heading);
    }
    p {
      margin: 0;
    }
    small {
      color: var(--color-text-muted);
      font-size: 0.875rem;
    }
  `,
})
export class RewardOfferWidget {
  private readonly points = inject(Points);
  protected readonly options = readRewardOfferOptions(
    injectWidget<RewardOfferOptions>().options,
  );
  protected readonly offer = computed(() => {
    const mine = this.points.current();
    if (!mine) return undefined;
    const { balance } = mine.ledger;
    const { rewards } = mine.rules;
    const reward =
      rewards.find(({ id }) => id === this.options.reward) ??
      closestReward(rewards, balance);
    return (
      reward && {
        ...reward,
        has: Math.min(balance, reward.points),
        missing: Math.max(reward.points - balance, 0),
      }
    );
  });
}
