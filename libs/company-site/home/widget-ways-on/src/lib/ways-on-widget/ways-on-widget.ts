import { Component, computed, inject } from '@angular/core';
import { Router } from '@angular/router';
import {
  CompanyTextPipe,
  OpenPlaces,
  Part,
} from '@marketplace/company-site/parts/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { Icon } from '@marketplace/design-system/icon';
import { WaysOnOptions, readWaysOnOptions } from '../ways-on-options';

/**
 * Where to go from here, as large lines. What the market switched off isn't
 * offered, and neither is the page somebody is on.
 */
@Component({
  selector: 'company-site-ways-on-widget',
  imports: [CompanyTextPipe, Icon, MarketLink, Part],
  template: `<company-site-part [heading]="heading">
    <ul>
      @for (way of ways(); track way.path) {
        <li>
          <a [coreMarketLink]="way.path">
            <strong>{{ way.title | companyText }}</strong>
            <span>{{ way.text | companyText }}</span>
            <ds-icon name="arrow-right" />
          </a>
        </li>
      }
    </ul>
  </company-site-part>`,
  styleUrl: './ways-on-widget.scss',
  // Nowhere to go is no reason for a heading.
  host: { '[hidden]': '!ways().length' },
})
export class WaysOnWidget {
  private readonly widget = injectWidget<WaysOnOptions>();
  private readonly places = inject(OpenPlaces);
  private readonly address = inject(Router).url.split(/[?#]/)[0];

  protected readonly options = readWaysOnOptions(this.widget.options);
  protected readonly heading = this.widget.label ? '' : this.options.heading;
  protected readonly ways = computed(() =>
    this.places
      .among(this.options.ways)
      .filter(({ path }) => !path || !this.address.endsWith(`/${path}`)),
  );
}
