import {
  Component,
  booleanAttribute,
  computed,
  inject,
  input,
  output,
} from '@angular/core';
import { Actions } from '@marketplace/core/actions/util';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Modules } from '@marketplace/core/modules/util';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { Button } from '@marketplace/design-system/button';
import { Order } from '@marketplace/entities/order/model';
import { OrderStep, adviceFor } from '@marketplace/orders/history/util';

/** Steps that lead to another page, which a market may not have. */
const PAGES: Readonly<
  Partial<Record<OrderStep, { module: string; label: string }>>
> = {
  track: { module: 'orders/delivery', label: 'See where it is' },
  'send-back': { module: 'orders/returns', label: 'Send something back' },
};

/** What happens now with an order, and the one thing its buyer would do next. */
@Component({
  selector: 'orders-advice',
  imports: [Button, MarketLink, TextPipe],
  template: `<p>{{ advice().text | text: advice().values }}</p>
    @if (page(); as next) {
      <a
        dsButton
        variant="secondary"
        size="small"
        [coreMarketLink]="next.module"
        [marketLinkParams]="{ orderId: order().id }"
        >{{ next.label | text }}</a
      >
    } @else if (advice().step === 'pay' && canPay()) {
      <button dsButton size="small" type="button" (click)="pay()">
        {{ 'Pay now' | text }}
      </button>
    } @else if (advice().step === 'confirm') {
      <button
        dsButton
        size="small"
        type="button"
        [loading]="busy()"
        (click)="confirmed.emit()"
      >
        {{ 'I have it' | text }}
      </button>
    }`,
  styles: `
    :host {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      gap: calc(var(--space) * 3);
    }
    p {
      flex: 1 1 16rem;
      margin: 0;
    }
  `,
})
export class Advice {
  private readonly actions = inject(Actions);
  private readonly modules = inject(Modules);

  readonly order = input.required<Order>();
  readonly busy = input(false, { transform: booleanAttribute });
  /** Its buyer has it in their hands. */
  readonly confirmed = output();

  protected readonly advice = computed(() => adviceFor(this.order()));
  protected readonly page = computed(() => {
    const { step } = this.advice();
    const page = step && PAGES[step];
    return page && this.modules.isOn(page.module) ? page : undefined;
  });
  protected readonly canPay = computed(() =>
    this.actions.isAvailable('checkout.start'),
  );

  protected pay(): void {
    void this.actions.run({
      name: 'checkout.start',
      params: { orderId: this.order().id },
    });
  }
}
