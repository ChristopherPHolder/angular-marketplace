import { Component, input, output } from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { Banner } from '@marketplace/design-system/banner';
import { Link } from '@marketplace/design-system/link';
import { BannerOptions } from '../banner-options';

/** A strip from edge to edge, on top of everything. */
@Component({
  selector: 'discovery-banner-bar',
  imports: [Banner, Link, MarketLink, TextPipe],
  template: `<ds-banner
    [label]="options().title | text"
    [closeLabel]="options().canClose ? ('Close' | text) : ''"
    (openChange)="closed.emit()"
  >
    <strong>{{ options().title | text }}</strong> {{ options().text | text }}
    <a dsLink [coreMarketLink]="options().path">{{ options().link | text }}</a>
  </ds-banner>`,
})
export class BannerBar {
  readonly options = input.required<BannerOptions>();
  readonly closed = output<void>();
}
