import { Component, input } from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { Button } from '@marketplace/design-system/button';
import { Image } from '@marketplace/design-system/image';
import { Guide } from '@marketplace/entities/guide/model';
import { GuideTitlePipe } from '@marketplace/entities/guide/ui';
import { GuideTeaserOptions } from '../guide-teaser-options';

/** Picture and words beside each other, with a lot of room. */
@Component({
  selector: 'discovery-guide-teaser-full',
  imports: [Button, GuideTitlePipe, Image, MarketLink, TextPipe],
  template: `<div class="wide">
    <ds-image class="picture" ratio="4 / 3" [src]="one().cover?.src" alt="" />
    <div class="words">
      <p class="over">{{ options().title | text }}</p>
      <h2>{{ one() | guideTitle }}</h2>
      <p>{{ one().summary | text }}</p>
      <p class="small">
        {{ '{count} minutes to read' | text: { count: one().minutes } }}
      </p>
      <a
        dsButton
        size="large"
        [coreMarketLink]="'discovery/guides/guide/' + one().id"
        >{{ options().link | text }}</a
      >
    </div>
  </div>`,
  styles: `
    .wide {
      display: grid;
      gap: calc(var(--space) * 6);
    }
    @container (width >= 44rem) {
      .wide {
        grid-template-columns: 1fr 1fr;
        align-items: center;
      }
    }
    .picture {
      overflow: hidden;
      border-radius: var(--radius);
    }
    .over {
      margin: 0;
      color: var(--color-primary);
      font-weight: 600;
    }
    h2 {
      margin: calc(var(--space) * 2) 0;
      font: 700 clamp(1.5rem, 6cqi, 2.5rem) / 1.15 var(--font-heading);
      text-wrap: balance;
    }
    p {
      max-inline-size: 55ch;
    }
    .small {
      color: var(--color-text-muted);
    }
  `,
})
export class GuideTeaserFull {
  readonly options = input.required<GuideTeaserOptions>();
  readonly one = input.required<Guide>();
}
