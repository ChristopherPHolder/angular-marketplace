import { Component, inject, input } from '@angular/core';
import { MoneyPipe, TextPipe } from '@marketplace/core/localization/ui';
import { Modules } from '@marketplace/core/modules/util';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { Button } from '@marketplace/design-system/button';
import { EmptyState } from '@marketplace/design-system/empty-state';
import { Order } from '@marketplace/entities/order/model';

/** It worked: where the money is, and where to go on from here. */
@Component({
  selector: 'orders-cancelled',
  imports: [Button, EmptyState, MarketLink, MoneyPipe, TextPipe],
  template: `<ds-empty-state
    icon="success"
    [level]="1"
    [heading]="'The order is cancelled' | text"
  >
    <p>
      @if (wasPaid()) {
        {{
          'We told the seller. Your {amount} is on its way back.'
            | text: { amount: (order().total | money) }
        }}
      } @else {
        {{ 'We told the seller. You have nothing to pay.' | text }}
      }
    </p>
    <div>
      @if (wasPaid() && modules.isOn('orders/refunds')) {
        <a dsButton coreMarketLink="orders/refunds">{{
          'Follow the money' | text
        }}</a>
      }
      <a dsButton variant="secondary" coreMarketLink="orders/history">{{
        'All your orders' | text
      }}</a>
    </div>
  </ds-empty-state>`,
  styles: `
    div {
      display: flex;
      flex-wrap: wrap;
      justify-content: center;
      gap: calc(var(--space) * 3);
    }
  `,
  // Whoever listens hears that it worked: the button they pressed is gone.
  host: { role: 'status' },
})
export class Cancelled {
  protected readonly modules = inject(Modules);

  readonly order = input.required<Order>();
  readonly wasPaid = input.required<boolean>();
}
