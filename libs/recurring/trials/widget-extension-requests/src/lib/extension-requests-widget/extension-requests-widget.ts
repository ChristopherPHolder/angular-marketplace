import { Component, computed, signal } from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { Alert } from '@marketplace/design-system/alert';
import { Link } from '@marketplace/design-system/link';
import {
  ExtensionRequestsOptions,
  readExtensionRequestsOptions,
} from '../extension-requests-options';

/** When a trial may run longer. */
@Component({
  selector: 'recurring-extension-requests-widget',
  imports: [Alert, Link, MarketLink, TextPipe],
  template: `@if (isShown()) {
    <ds-alert
      tone="info"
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
export class ExtensionRequestsWidget {
  private readonly widget = injectWidget<ExtensionRequestsOptions>();
  protected readonly options = readExtensionRequestsOptions(
    this.widget.options,
  );
  protected readonly isClosed = signal(false);
  protected readonly isShown = computed(() => !this.isClosed());
}
