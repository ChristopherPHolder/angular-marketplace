import { Component, computed, signal } from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { Banner } from '@marketplace/design-system/banner';
import { Link } from '@marketplace/design-system/link';
import {
  VoucherBannerOptions,
  readVoucherBannerOptions,
} from '../voucher-banner-options';

/** A code everybody may use, on top of the page. */
@Component({
  selector: 'purchase-voucher-banner-widget',
  imports: [Banner, Link, MarketLink, TextPipe],
  template: `@if (isShown()) {
    <ds-banner
      [label]="options.title | text"
      [closeLabel]="options.canClose ? ('Close' | text) : ''"
      (openChange)="isClosed.set(true)"
    >
      <strong>{{ options.title | text }}</strong> {{ options.text | text }}
      <a dsLink [coreMarketLink]="options.path">{{ options.link | text }}</a>
    </ds-banner>
  }`,
  styles: `
    :host {
      display: block;
      container-type: inline-size;
    }
    :host:empty {
      display: none;
    }
  `,
})
export class VoucherBannerWidget {
  private readonly widget = injectWidget<VoucherBannerOptions>();
  protected readonly options = readVoucherBannerOptions(this.widget.options);
  protected readonly isClosed = signal(false);
  protected readonly isShown = computed(() => !this.isClosed());
}
