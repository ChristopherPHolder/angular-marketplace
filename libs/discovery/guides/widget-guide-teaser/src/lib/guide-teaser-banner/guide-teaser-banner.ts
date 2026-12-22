import { Component, input } from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { Button } from '@marketplace/design-system/button';
import { Image } from '@marketplace/design-system/image';
import { Guide } from '@marketplace/entities/guide/model';
import { GuideTitlePipe } from '@marketplace/entities/guide/ui';
import { GuideTeaserOptions } from '../guide-teaser-options';

/** The words on top of the picture, across the whole width. */
@Component({
  selector: 'discovery-guide-teaser-banner',
  imports: [Button, GuideTitlePipe, Image, MarketLink, TextPipe],
  template: `<div class="banner">
    <ds-image class="picture" ratio="21 / 9" [src]="one().cover?.src" alt="" />
    <div class="words">
      <h2>{{ one() | guideTitle }}</h2>
      <p>{{ one().summary | text }}</p>
      <a dsButton [coreMarketLink]="'discovery/guides/guide/' + one().id">{{
        options().link | text
      }}</a>
    </div>
  </div>`,
  styles: `
    .banner {
      display: grid;
      overflow: hidden;
      border-radius: var(--radius);
    }
    .banner > * {
      grid-area: 1 / 1;
    }
    .picture {
      block-size: 100%;
      min-block-size: 16rem;
    }
    .words {
      z-index: 1;
      align-self: end;
      padding: calc(var(--space) * 6);
      background: linear-gradient(
        transparent,
        color-mix(in srgb, var(--color-text) 80%, transparent)
      );
      color: var(--color-background);
    }
    h2 {
      margin: 0;
      font: 700 clamp(1.25rem, 5cqi, 2rem) / 1.2 var(--font-heading);
    }
    p {
      max-inline-size: 55ch;
      margin: calc(var(--space) * 2) 0 calc(var(--space) * 4);
    }
  `,
})
export class GuideTeaserBanner {
  readonly options = input.required<GuideTeaserOptions>();
  readonly one = input.required<Guide>();
}
