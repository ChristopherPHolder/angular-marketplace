import { Component } from '@angular/core';
import { BlockHeading } from '@marketplace/blocks/parts/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { Button } from '@marketplace/design-system/button';
import { Icon, isIconName } from '@marketplace/design-system/icon';
import {
  ButtonRowOptions,
  RowButton,
  readButtonRowOptions,
} from '../button-row-options';

/** A few buttons next to each other, the most important one first. */
@Component({
  selector: 'blocks-button-row-widget',
  imports: [BlockHeading, Button, Icon, MarketLink, TextPipe],
  template: `<div class="row" [class.centred]="design === 'centred'">
    @if (options.title || options.text) {
      <blocks-block-heading [heading]="options.title" [text]="options.text" />
    }
    <ul>
      @for (one of options.buttons; track $index) {
        <li>
          <a
            dsButton
            size="large"
            wide
            [variant]="$first ? 'primary' : 'secondary'"
            [coreMarketLink]="one.link"
            >{{ one.label | text }}
            @if (iconOf(one); as icon) {
              <ds-icon [name]="icon" [size]="18" />
            }
          </a>
        </li>
      }
    </ul>
  </div>`,
  styles: `
    :host {
      display: block;
      container-type: inline-size;
    }
    .row {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      justify-content: space-between;
      gap: calc(var(--space) * 4) calc(var(--space) * 8);
      padding: clamp(calc(var(--space) * 5), 4cqi, calc(var(--space) * 8));
      border-radius: calc(var(--radius) * 1.5);
      background: color-mix(
        in srgb,
        var(--color-primary) 8%,
        var(--color-surface)
      );
      color: var(--color-text);
    }
    .centred {
      flex-direction: column;
      padding: 0;
      background: none;
      text-align: center;
    }
    ul {
      display: flex;
      flex: 1 1 auto;
      flex-wrap: wrap;
      justify-content: end;
      gap: calc(var(--space) * 3);
      margin: 0;
      padding: 0;
      list-style: none;
    }
    .centred ul {
      justify-content: center;
    }
    @container (width < 40rem) {
      ul {
        display: grid;
        flex-basis: 100%;
      }
    }
  `,
})
export class ButtonRowWidget {
  private readonly widget = injectWidget<ButtonRowOptions>();
  protected readonly design = this.widget.design ?? 'in-a-box';
  protected readonly options = readButtonRowOptions(this.widget.options);

  protected iconOf({ icon = '' }: RowButton) {
    return isIconName(icon) ? icon : undefined;
  }
}
