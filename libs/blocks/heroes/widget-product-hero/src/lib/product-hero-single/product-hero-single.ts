import { Component, input } from '@angular/core';
import { SpeculativeLink } from '@rx-angular/speculative-link';
import { MoneyPipe, TextPipe } from '@marketplace/core/localization/ui';
import { MediaImage } from '@marketplace/core/media/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { Button } from '@marketplace/design-system/button';
import { Listing } from '@marketplace/entities/listing/model';
import { ProductHeroOptions } from '../product-hero-options';

/** The picture on a color, with the name running behind it. */
@Component({
  selector: 'blocks-product-hero-single',
  imports: [
    Button,
    MarketLink,
    MediaImage,
    MoneyPipe,
    SpeculativeLink,
    TextPipe,
  ],
  template: `@let one = listings()[0];
    <div class="hero">
      <p class="behind" aria-hidden="true">{{ one.title }}</p>
      <div class="picture">
        @if (one.pictures[0]; as picture) {
          <core-media-image
            ratio="auto"
            [picture]="picture"
            [sizes]="{ phone: '100vw', desktop: '55vw' }"
            priority
          />
        }
      </div>
      <div class="words">
        <h1>{{ one.title }}</h1>
        <p class="price">{{ one.price | money }}</p>
        <a
          dsButton
          size="large"
          [coreMarketLink]="'listing/details/' + one.id"
          #to="coreMarketLink"
          [speculativeLink]="to.ahead()"
          >{{ options().label | text }}</a
        >
      </div>
    </div>`,
  styles: `
    .hero {
      position: relative;
      display: grid;
      grid-template-columns: minmax(0, 1fr);
      justify-items: center;
      overflow: hidden;
      padding: calc(var(--space) * 8) calc(var(--space) * 5);
      border-radius: var(--radius);
      background: var(--color-primary);
      color: var(--color-on-primary);
    }
    .behind {
      grid-area: 1 / 1;
      place-self: start;
      margin: 0;
      font: 800 clamp(4rem, 24cqi, 18rem) / 0.8 var(--font-heading);
      letter-spacing: -0.05em;
      text-transform: uppercase;
      white-space: nowrap;
      opacity: 0.22;
    }
    .picture {
      grid-area: 1 / 1;
      inline-size: min(100%, 44rem);
      margin-block-start: 12cqi;
      aspect-ratio: 4 / 3;
      overflow: hidden;
      border-radius: calc(var(--radius) * 2);
      box-shadow: 0 2rem 4rem -2rem
        color-mix(in srgb, var(--color-text) 60%, transparent);
    }
    core-media-image {
      block-size: 100%;
    }
    .words {
      display: grid;
      justify-items: center;
      gap: calc(var(--space) * 3);
      padding-block-start: calc(var(--space) * 6);
      text-align: center;
    }
    h1 {
      margin: 0;
      font: 600 1.5rem / 1.2 var(--font-heading);
    }
    .price {
      margin: 0;
      font: 400 1.125rem var(--font-body);
    }
    .words a {
      background: var(--color-surface);
      color: var(--color-text);
    }
    @container (width >= 40rem) {
      .words {
        display: flex;
        align-items: center;
        justify-content: space-between;
        inline-size: min(100%, 44rem);
        text-align: start;
      }
      h1 {
        flex: 1;
      }
    }
  `,
})
export class ProductHeroSingle {
  readonly options = input.required<ProductHeroOptions>();
  readonly listings = input.required<readonly Listing[]>();
}
