import { Component, computed, inject, signal } from '@angular/core';
import { Params } from '@angular/router';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { Button } from '@marketplace/design-system/button';
import { EmptyState } from '@marketplace/design-system/empty-state';
import { Icon } from '@marketplace/design-system/icon';
import { CancellationsStore } from '@marketplace/orders/cancellations/data-access';
import {
  CancelButtonOptions,
  readCancelButtonOptions,
} from '../cancel-button-options';

/** Calls an order off, as long as nobody has sent it. */
@Component({
  selector: 'orders-cancel-button-widget',
  imports: [Button, EmptyState, Icon, MarketLink, TextPipe],
  template: `@if (!orderId) {
      <ds-empty-state
        [heading]="'Open an order to see this' | text"
        [level]="3"
      />
    } @else {
      @if (isAvailable()) {
        <div class="view">
          <a
            dsButton
            size="large"
            wide
            coreMarketLink="orders/cancellations"
            [marketLinkParams]="params"
            ><ds-icon name="close" /> {{ label() | text }}</a
          >
          <p>{{ options.text | text }}</p>
        </div>
      }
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
  host: { '[hidden]': `options.whenEmpty === 'hide' && (!orderId)` },
})
export class CancelButtonWidget {
  private readonly widget = injectWidget<CancelButtonOptions>();
  protected readonly orderId = this.widget.context['orderId'];
  private readonly store = inject(CancellationsStore);
  private readonly order = this.store.one(() => this.orderId);
  protected readonly options = readCancelButtonOptions(this.widget.options);
  protected readonly params: Params = this.orderId
    ? { orderId: this.orderId }
    : {};
  protected readonly label = signal(this.options.title);
  protected readonly isAvailable = computed(() =>
    ['placed', 'paid', 'preparing'].includes(
      (this.order.hasValue() && this.order.value()?.status) || '',
    ),
  );
}
