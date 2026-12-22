import { Component, signal } from '@angular/core';
import { Params } from '@angular/router';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { Button } from '@marketplace/design-system/button';
import { EmptyState } from '@marketplace/design-system/empty-state';
import { Icon } from '@marketplace/design-system/icon';
import {
  ReserveButtonOptions,
  readReserveButtonOptions,
} from '../reserve-button-options';

/** Keeps something until somebody has made up their mind. */
@Component({
  selector: 'purchase-reserve-button-widget',
  imports: [Button, EmptyState, Icon, MarketLink, TextPipe],
  template: `@if (!listingId) {
      <ds-empty-state
        [heading]="'Open a listing to see this' | text"
        [level]="3"
      />
    } @else {
      <div class="view">
        <a
          dsButton
          size="large"
          wide
          coreMarketLink="purchase/reservations/reserve"
          [marketLinkParams]="params"
          ><ds-icon name="calendar" /> {{ label() | text }}</a
        >
        <p>{{ options.text | text }}</p>
      </div>
    }`,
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
  host: { '[hidden]': `options.whenEmpty === 'hide' && (!listingId)` },
})
export class ReserveButtonWidget {
  private readonly widget = injectWidget<ReserveButtonOptions>();
  protected readonly listingId = this.widget.context['listingId'];
  protected readonly options = readReserveButtonOptions(this.widget.options);
  protected readonly params: Params = this.listingId
    ? { listingId: this.listingId }
    : {};
  protected readonly label = signal(this.options.title);
}
