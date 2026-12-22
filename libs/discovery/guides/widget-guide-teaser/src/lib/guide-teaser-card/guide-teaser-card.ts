import { Component, input } from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { Button } from '@marketplace/design-system/button';
import { Card } from '@marketplace/design-system/card';
import { Image } from '@marketplace/design-system/image';
import { Guide } from '@marketplace/entities/guide/model';
import { GuideTitlePipe } from '@marketplace/entities/guide/ui';
import { GuideTeaserOptions } from '../guide-teaser-options';

/** A card with its picture on top. */
@Component({
  selector: 'discovery-guide-teaser-card',
  imports: [Button, Card, GuideTitlePipe, Image, MarketLink, TextPipe],
  template: `<ds-card variant="raised">
    <div slot="media">
      <ds-image
        class="picture"
        ratio="16 / 9"
        [src]="one().cover?.src"
        alt=""
      />
    </div>
    <h3>{{ one() | guideTitle }}</h3>
    <p>{{ one().summary | text }}</p>
    <p class="small">
      {{ '{count} minutes to read' | text: { count: one().minutes } }}
    </p>
    <a
      dsButton
      variant="secondary"
      [coreMarketLink]="'discovery/guides/guide/' + one().id"
      >{{ options().link | text }}</a
    >
  </ds-card>`,
  styles: `
    :host {
      display: block;
      max-inline-size: 26rem;
    }
    h3 {
      margin: 0 0 calc(var(--space) * 2);
      font: 600 1.25rem var(--font-heading);
    }
    p {
      margin: 0 0 calc(var(--space) * 3);
    }
    .small {
      color: var(--color-text-muted);
    }
  `,
})
export class GuideTeaserCard {
  readonly options = input.required<GuideTeaserOptions>();
  readonly one = input.required<Guide>();
}
