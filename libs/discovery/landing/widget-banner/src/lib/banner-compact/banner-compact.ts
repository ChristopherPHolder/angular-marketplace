import { Component, input } from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { Icon } from '@marketplace/design-system/icon';
import { Link } from '@marketplace/design-system/link';
import { BannerOptions } from '../banner-options';

/** One line, without a frame. */
@Component({
  selector: 'discovery-banner-compact',
  imports: [Icon, Link, MarketLink, TextPipe],
  template: `<p>
    <ds-icon name="sparkles" /> <span>{{ options().text | text }}</span>
    <a dsLink [coreMarketLink]="options().path">{{ options().link | text }}</a>
  </p>`,
  styles: `
    p {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      gap: calc(var(--space) * 2);
      margin: 0;
      font-size: 0.9375rem;
    }
    ds-icon {
      color: var(--color-primary);
    }
  `,
})
export class BannerCompact {
  readonly options = input.required<BannerOptions>();
}
