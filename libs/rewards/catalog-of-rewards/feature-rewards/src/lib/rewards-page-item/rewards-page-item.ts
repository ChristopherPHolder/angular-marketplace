import { Component, input } from '@angular/core';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { Image } from '@marketplace/design-system/image';
import { Reward } from '@marketplace/entities/reward/model';
import { RewardTitlePipe } from '@marketplace/entities/reward/ui';

/** Tells one of the rewards from the others. */
@Component({
  selector: 'rewards-rewards-page-item',
  imports: [Image, MarketLink, RewardTitlePipe],
  template: `<ds-image [src]="reward().picture?.src" alt="" />
    <div>
      <a
        class="title"
        [coreMarketLink]="
          'rewards/catalog-of-rewards/reward-detail/' + reward().id
        "
        >{{ reward() | rewardTitle }}</a
      >
    </div>`,
  styles: `
    :host {
      display: grid;
      grid-template-columns: auto 1fr;
      align-items: start;
      gap: calc(var(--space) * 3);
      text-align: start;
    }
    ds-image {
      inline-size: 3rem;
      aspect-ratio: 1;
      border-radius: var(--radius);
      overflow: hidden;
    }
    .title {
      color: inherit;
      font-weight: 600;
    }
  `,
})
export class RewardsPageItem {
  readonly reward = input.required<Reward>();
}
