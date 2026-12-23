import { Component, signal } from '@angular/core';
import { Params } from '@angular/router';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { Button } from '@marketplace/design-system/button';
import { Icon } from '@marketplace/design-system/icon';
import { ClockInOptions, readClockInOptions } from '../clock-in-options';

/** The way to start the clock at the beginning of a day. */
@Component({
  selector: 'staff-clock-in-widget',
  imports: [Button, Icon, MarketLink, TextPipe],
  template: `<div class="view">
    <a
      dsButton
      size="large"
      wide
      coreMarketLink="staff/time-clock"
      [marketLinkParams]="params"
      ><ds-icon name="clock" /> {{ label() | text }}</a
    >
    <p>{{ options.text | text }}</p>
  </div>`,
  styles: `
    :host {
      display: block;
      container-type: inline-size;
    }
    .view {
      display: block;
      max-inline-size: 28rem;
    }
    p {
      margin: calc(var(--space) * 2) 0 0;
      color: var(--color-text-muted);
      font-size: 0.875rem;
      text-align: center;
    }
  `,
})
export class ClockInWidget {
  private readonly widget = injectWidget<ClockInOptions>();
  protected readonly options = readClockInOptions(this.widget.options);
  protected readonly params: Params = {};
  protected readonly label = signal(this.options.title);
}
