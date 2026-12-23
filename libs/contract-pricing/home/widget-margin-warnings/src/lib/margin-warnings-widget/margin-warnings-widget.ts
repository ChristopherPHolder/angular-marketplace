import { Component, computed, signal } from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { Alert } from '@marketplace/design-system/alert';
import { Link } from '@marketplace/design-system/link';
import {
  MarginWarningsOptions,
  readMarginWarningsOptions,
} from '../margin-warnings-options';

/** Lists with a large discount need a second look. */
@Component({
  selector: 'contract-pricing-margin-warnings-widget',
  imports: [Alert, Link, MarketLink, TextPipe],
  template: `@if (isShown()) {
    <ds-alert
      tone="warning"
      [heading]="options.title | text"
      [closeLabel]="options.canClose ? ('Close' | text) : ''"
      (closed)="isClosed.set(true)"
    >
      {{ options.text | text }}
      <a dsLink [coreMarketLink]="options.path">{{ options.link | text }}</a>
    </ds-alert>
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
export class MarginWarningsWidget {
  private readonly widget = injectWidget<MarginWarningsOptions>();
  protected readonly options = readMarginWarningsOptions(this.widget.options);
  protected readonly isClosed = signal(false);
  protected readonly isShown = computed(() => !this.isClosed());
}
