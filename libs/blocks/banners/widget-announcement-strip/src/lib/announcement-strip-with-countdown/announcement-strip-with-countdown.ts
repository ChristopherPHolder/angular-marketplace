import { Component, input } from '@angular/core';
import { BannersAction, BannersOffer } from '@marketplace/blocks/banners/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Countdown } from '@marketplace/design-system/countdown';
import { Promotion } from '@marketplace/entities/promotion/model';
import { PromotionTitlePipe } from '@marketplace/entities/promotion/ui';
import { AnnouncementStripOptions } from '../announcement-strip-options';

/** A band in the color of the market, with the time that is left. */
@Component({
  selector: 'blocks-announcement-strip-with-countdown',
  imports: [
    BannersAction,
    BannersOffer,
    Countdown,
    PromotionTitlePipe,
    TextPipe,
  ],
  template: `@let one = promotions()[0];
    <div class="strip">
      <p class="offer"><blocks-banners-offer [promotion]="one" /></p>
      <p class="name">{{ one | promotionTitle }}</p>
      <ds-countdown
        [until]="one.endsAt"
        [labels]="{
          days: ('days' | text),
          hours: ('hrs' | text),
          minutes: ('min' | text),
          seconds: ('sec' | text),
        }"
        [label]="'Ends in' | text"
      />
      <blocks-banners-action
        variant="secondary"
        [label]="options().label"
        [link]="options().link"
      />
    </div>`,
  styles: `
    .strip {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      justify-content: center;
      gap: calc(var(--space) * 2) calc(var(--space) * 6);
      padding: calc(var(--space) * 3) calc(var(--space) * 4);
      background: linear-gradient(
        100deg,
        var(--color-primary),
        color-mix(in oklab, var(--color-primary), var(--color-text) 35%)
      );
      color: var(--color-on-primary);
      font-family: var(--font-body);
    }
    p {
      margin: 0;
    }
    .offer {
      font: 700 1.5rem / 1.1 var(--font-heading);
      letter-spacing: -0.02em;
    }
    ds-countdown {
      padding: calc(var(--space) * 1.5) calc(var(--space) * 4);
      border-radius: 99px;
      background: var(--color-surface);
    }
    @container (width < 40rem) {
      .strip {
        justify-content: space-between;
      }
      .name {
        order: -1;
        flex: 1 0 100%;
        font-size: 0.875rem;
      }
    }
  `,
})
export class AnnouncementStripWithCountdown {
  readonly options = input.required<AnnouncementStripOptions>();
  readonly promotions = input.required<readonly Promotion[]>();
}
