import { Component, computed, signal } from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { Alert } from '@marketplace/design-system/alert';
import { Link } from '@marketplace/design-system/link';
import {
  OffContractWarningOptions,
  readOffContractWarningOptions,
} from '../off-contract-warning-options';

/** A warning before something is bought outside the agreements. */
@Component({
  selector: 'procurement-off-contract-warning-widget',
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
export class OffContractWarningWidget {
  private readonly widget = injectWidget<OffContractWarningOptions>();
  protected readonly options = readOffContractWarningOptions(
    this.widget.options,
  );
  protected readonly isClosed = signal(false);
  protected readonly isShown = computed(() => !this.isClosed());
}
