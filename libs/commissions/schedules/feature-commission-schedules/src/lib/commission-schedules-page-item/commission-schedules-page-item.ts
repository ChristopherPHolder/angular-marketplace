import { Component, input } from '@angular/core';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { Icon } from '@marketplace/design-system/icon';
import { RateCard } from '@marketplace/entities/rate-card/model';
import { RateCardTitlePipe } from '@marketplace/entities/rate-card/ui';

/** Tells one of the rate cards from the others. */
@Component({
  selector: 'commissions-commission-schedules-page-item',
  imports: [Icon, MarketLink, RateCardTitlePipe],
  template: `<span class="mark"><ds-icon name="wallet" [size]="20" /></span>
    <div>
      <a
        class="title"
        [coreMarketLink]="
          'commissions/schedules/commission-schedule/' + rateCard().id
        "
        >{{ rateCard() | rateCardTitle }}</a
      >
      <small>
        <span>{{ rateCard().carrierName }}</span>
      </small>
    </div>`,
  styles: `
    :host {
      display: grid;
      grid-template-columns: auto 1fr;
      align-items: start;
      gap: calc(var(--space) * 3);
      text-align: start;
    }
    .mark {
      inline-size: 3rem;
      aspect-ratio: 1;
      border-radius: var(--radius);
      overflow: hidden;
    }
    .mark {
      display: grid;
      place-content: center;
      background: color-mix(in srgb, var(--color-primary) 12%, transparent);
      color: var(--color-primary);
    }
    .title {
      color: inherit;
      font-weight: 600;
    }
    small {
      display: flex;
      flex-wrap: wrap;
      column-gap: calc(var(--space) * 3);
      color: var(--color-text-muted);
    }
    small a {
      color: inherit;
    }
  `,
})
export class CommissionSchedulesPageItem {
  readonly rateCard = input.required<RateCard>();
}
