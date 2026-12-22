import { Component, input } from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { Button } from '@marketplace/design-system/button';
import { Video } from '@marketplace/design-system/video';
import { Listing } from '@marketplace/entities/listing/model';
import { HeroOptions } from '../hero-options';

/**
 * A quiet video behind the words. It stands still for people who asked for
 * less motion.
 */
@Component({
  selector: 'discovery-hero-video',
  imports: [Button, MarketLink, TextPipe, Video],
  template: `<div class="stage">
    <ds-video
      ambient
      cover
      [src]="options().video"
      [label]="options().title | text"
      [playLabel]="'Play' | text"
      [pauseLabel]="'Pause' | text"
      [poster]="listings()[0]?.pictures?.[0]?.src"
    />
    <div class="words">
      <h2>{{ options().title | text }}</h2>
      <p>{{ options().text | text }}</p>
      <a dsButton size="large" [coreMarketLink]="options().path">{{
        options().link | text
      }}</a>
    </div>
  </div>`,
  styles: `
    .stage {
      display: grid;
      min-block-size: min(34rem, 70svh);
      overflow: hidden;
      border-radius: var(--radius);
    }
    .stage > * {
      grid-area: 1 / 1;
      min-inline-size: 0;
    }
    .words {
      z-index: 1;
      align-self: end;
      padding: calc(var(--space) * 6);
      background: linear-gradient(transparent, rgb(0 0 0 / 0.72) 45%);
      color: white;
    }
    @container (width >= 48rem) {
      .words {
        padding: calc(var(--space) * 12);
      }
    }
    h2 {
      margin: 0;
      font: 700 clamp(1.875rem, 6cqi, 3.5rem) / 1.1 var(--font-heading);
      text-wrap: balance;
    }
    p {
      max-inline-size: 44ch;
      margin: calc(var(--space) * 4) 0 calc(var(--space) * 6);
      font-size: 1.125rem;
    }
  `,
})
export class HeroVideo {
  readonly options = input.required<HeroOptions>();
  readonly listings = input.required<readonly Listing[]>();
}
