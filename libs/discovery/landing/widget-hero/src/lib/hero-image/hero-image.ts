import { Component, input } from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MediaImage } from '@marketplace/core/media/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { Button } from '@marketplace/design-system/button';
import { Listing } from '@marketplace/entities/listing/model';
import { HeroOptions } from '../hero-options';

/** A large picture of the newest thing there is, with the words on it. */
@Component({
  selector: 'discovery-hero-image',
  imports: [Button, MarketLink, MediaImage, TextPipe],
  template: `<div class="stage">
    @if (listings()[0]?.pictures?.[0]; as picture) {
      <core-media-image
        priority
        [picture]="picture"
        [sizes]="{ phone: '100vw', desktop: '80rem' }"
      />
    } @else {
      <span class="ground"></span>
    }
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
    .ground {
      background: var(--color-primary);
    }
    core-media-image {
      block-size: 100%;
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
export class HeroImage {
  readonly options = input.required<HeroOptions>();
  readonly listings = input.required<readonly Listing[]>();
}
