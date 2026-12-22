import { Component, input } from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { Button } from '@marketplace/design-system/button';
import { Icon } from '@marketplace/design-system/icon';
import { BannerOptions } from '../banner-options';

/** Large and in the middle, for a page that is about it. */
@Component({
  selector: 'discovery-banner-card',
  imports: [Button, Icon, MarketLink, TextPipe],
  template: `<div class="card">
    <ds-icon name="sparkles" [size]="40" />
    <h2>{{ options().title | text }}</h2>
    <p>{{ options().text | text }}</p>
    <a dsButton [coreMarketLink]="options().path">{{
      options().link | text
    }}</a>
  </div>`,
  styles: `
    .card {
      display: grid;
      justify-items: center;
      gap: calc(var(--space) * 3);
      padding: calc(var(--space) * 8) calc(var(--space) * 5);
      border-radius: var(--radius);
      background: color-mix(
        in srgb,
        var(--color-primary) 10%,
        var(--color-surface)
      );
      text-align: center;
    }
    ds-icon {
      color: var(--color-primary);
    }
    h2 {
      margin: 0;
      font: 600 clamp(1.25rem, 5cqi, 1.75rem) / 1.25 var(--font-heading);
      text-wrap: balance;
    }
    p {
      max-inline-size: 48ch;
      margin: 0;
    }
  `,
})
export class BannerCard {
  readonly options = input.required<BannerOptions>();
}
