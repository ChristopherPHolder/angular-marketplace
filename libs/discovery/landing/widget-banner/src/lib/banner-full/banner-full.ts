import { Component, input, output } from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { Alert } from '@marketplace/design-system/alert';
import { Link } from '@marketplace/design-system/link';
import { BannerOptions } from '../banner-options';

/** A box among the rest of the page, with a heading. */
@Component({
  selector: 'discovery-banner-full',
  imports: [Alert, Link, MarketLink, TextPipe],
  template: `<ds-alert
    tone="info"
    [heading]="options().title | text"
    [closeLabel]="options().canClose ? ('Close' | text) : ''"
    (closed)="closed.emit()"
  >
    {{ options().text | text }}
    <a dsLink [coreMarketLink]="options().path">{{ options().link | text }}</a>
  </ds-alert>`,
})
export class BannerFull {
  readonly options = input.required<BannerOptions>();
  readonly closed = output<void>();
}
