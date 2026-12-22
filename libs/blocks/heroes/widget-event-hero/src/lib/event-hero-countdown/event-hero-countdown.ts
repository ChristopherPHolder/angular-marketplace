import { Component, input } from '@angular/core';
import { HeroesDayPipe } from '@marketplace/blocks/heroes/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MediaImage } from '@marketplace/core/media/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { Button } from '@marketplace/design-system/button';
import { Countdown } from '@marketplace/design-system/countdown';
import { Icon } from '@marketplace/design-system/icon';
import { Guide } from '@marketplace/entities/guide/model';
import { GuideTitlePipe } from '@marketplace/entities/guide/ui';
import { EventHeroOptions } from '../event-hero-options';

/** The next event across its picture, and how long it still takes. */
@Component({
  selector: 'blocks-event-hero-countdown',
  imports: [
    Button,
    Countdown,
    GuideTitlePipe,
    HeroesDayPipe,
    Icon,
    MarketLink,
    MediaImage,
    TextPipe,
  ],
  template: `@let one = events()[0];
    <div class="hero">
      @if (one.cover; as picture) {
        <core-media-image
          ratio="auto"
          [picture]="picture"
          [sizes]="{ phone: '100vw', desktop: '100vw' }"
          priority
        />
      }
      <div class="words">
        <p class="when">
          {{
            one.startsAt
              | heroesDay: { weekday: 'long', day: 'numeric', month: 'long' }
          }}
          @if (one.place) {
            <span class="place"
              ><ds-icon name="map-pin" /> {{ one.place }}</span
            >
          }
        </p>
        <h2>{{ one | guideTitle }}</h2>
        @if (one.startsAt; as start) {
          <ds-countdown
            [until]="start"
            [labels]="{
              days: ('days' | text),
              hours: ('hours' | text),
              minutes: ('minutes' | text),
              seconds: ('seconds' | text),
            }"
            [label]="'Until it starts' | text"
          />
        }
        <a
          dsButton
          size="large"
          [coreMarketLink]="'discovery/guides/guide/' + one.id"
          >{{ options().label | text }}</a
        >
      </div>
    </div>`,
  styles: `
    .hero {
      position: relative;
      overflow: hidden;
      border-radius: var(--radius);
      background: var(--color-text);
      color: var(--color-background);
      display: grid;
      align-items: end;
      min-block-size: clamp(28rem, 52cqi, 42rem);
    }
    core-media-image {
      position: absolute;
      inset: 0;
    }
    .words {
      position: relative;
      display: grid;
      justify-items: start;
      gap: calc(var(--space) * 5);
      padding: calc(var(--space) * 24)
        clamp(calc(var(--space) * 5), 5cqi, calc(var(--space) * 14))
        clamp(calc(var(--space) * 5), 5cqi, calc(var(--space) * 14));
      background: linear-gradient(
        transparent,
        color-mix(in srgb, var(--color-text) 78%, transparent) 55%
      );
    }
    .when {
      display: flex;
      flex-wrap: wrap;
      gap: calc(var(--space) * 1) calc(var(--space) * 4);
      margin: 0;
      font: 600 1rem var(--font-body);
    }
    .place {
      display: inline-flex;
      align-items: center;
      gap: calc(var(--space) * 1);
    }
    h2 {
      margin: 0;
      font: 700 clamp(2.25rem, 1rem + 6cqi, 6rem) / 1 var(--font-heading);
      letter-spacing: -0.03em;
      text-wrap: balance;
    }
    ds-countdown {
      padding: calc(var(--space) * 3) calc(var(--space) * 5);
      border-radius: var(--radius);
      background: var(--color-surface);
      font-size: clamp(1.125rem, 0.5rem + 2.4cqi, 2.25rem);
    }
  `,
})
export class EventHeroCountdown {
  readonly options = input.required<EventHeroOptions>();
  readonly events = input.required<readonly Guide[]>();
}
