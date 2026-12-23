import { Component } from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { Icon } from '@marketplace/design-system/icon';
import { Link } from '@marketplace/design-system/link';
import {
  ProtectionBadgeOptions,
  readProtectionBadgeOptions,
} from '../protection-badge-options';

/** What the market promises to everybody who buys here. */
@Component({
  selector: 'orders-protection-badge-widget',
  imports: [Icon, Link, MarketLink, TextPipe],
  templateUrl: './protection-badge-widget.html',
  styles: `
    :host {
      display: block;
      container-type: inline-size;
    }
    h2 {
      margin: 0 0 calc(var(--space) * 4);
      font: 600 1.375rem / 1.3 var(--font-heading);
      text-wrap: balance;
    }
    ul {
      margin: 0;
      padding: 0;
      list-style: none;
    }
    ul {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(min(100%, 16rem), 1fr));
      gap: calc(var(--space) * 4);
    }
    li {
      display: grid;
      grid-template-columns: auto 1fr;
      gap: calc(var(--space) * 3);
    }
    ds-icon {
      color: var(--color-success);
    }
    p {
      margin: 0;
    }
    a {
      display: inline-block;
      margin-block-start: calc(var(--space) * 4);
    }
  `,
})
export class ProtectionBadgeWidget {
  private readonly widget = injectWidget<ProtectionBadgeOptions>();
  protected readonly label = this.widget.label;
  protected readonly options = readProtectionBadgeOptions(this.widget.options);
}
