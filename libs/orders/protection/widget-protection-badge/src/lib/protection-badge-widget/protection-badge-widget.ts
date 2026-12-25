import { Component } from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';
import { WidgetFrame } from '@marketplace/core/widgets/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { Icon } from '@marketplace/design-system/icon';
import {
  ProtectionBadgeOptions,
  readProtectionBadgeOptions,
} from '../protection-badge-options';

/** What the market promises to everybody who buys here. */
@Component({
  selector: 'orders-protection-badge-widget',
  imports: [Icon, TextPipe, WidgetFrame],
  templateUrl: './protection-badge-widget.html',
  styles: `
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
  `,
})
export class ProtectionBadgeWidget {
  private readonly widget = injectWidget<ProtectionBadgeOptions>();
  protected readonly label = this.widget.label;
  protected readonly options = readProtectionBadgeOptions(this.widget.options);
}
