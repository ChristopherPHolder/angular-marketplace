import {
  Component,
  computed,
  inject,
  input,
  output,
  signal,
} from '@angular/core';
import { Attempt } from '@marketplace/core/errors/util';
import {
  DatePipe,
  MoneyPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { Alert } from '@marketplace/design-system/alert';
import { Button } from '@marketplace/design-system/button';
import { Radio, RadioOption } from '@marketplace/design-system/radio';
import { Order } from '@marketplace/entities/order/model';
import { CancellationsStore } from '@marketplace/orders/cancellations/data-access';
import { REASONS } from './reasons';

/** Says what happens to the money, asks why, and stops the order. */
@Component({
  selector: 'orders-cancel-form',
  imports: [
    Alert,
    Button,
    DatePipe,
    MarketLink,
    MoneyPipe,
    Radio,
    RadioOption,
    TextPipe,
  ],
  templateUrl: './cancel-form.html',
  styleUrl: './cancel-form.scss',
})
export class CancelForm {
  private readonly store = inject(CancellationsStore);

  readonly order = input.required<Order>();
  readonly cancelled = output<Order>();

  protected readonly names = computed(() =>
    this.order()
      .lines.map(({ listingName, quantity }) =>
        quantity > 1 ? `${quantity} × ${listingName}` : listingName,
      )
      .join(', '),
  );
  /** Nothing was taken for one that waits for its payment. */
  protected readonly wasPaid = computed(() => this.order().status !== 'placed');
  /** Somebody may have it in their hands at this moment. */
  protected readonly isPacked = computed(() =>
    ['preparing', 'ready'].includes(this.order().status),
  );

  protected readonly reasons = REASONS;
  protected readonly reason = signal('');
  protected readonly answer = computed(() => {
    const answer = REASONS.find(({ text }) => text === this.reason())?.answer;
    const needsDay = answer?.includes('{day}');
    return needsDay && !this.order().expectedAt ? undefined : answer;
  });
  protected readonly stopping = new Attempt();

  protected stop(): Promise<boolean> {
    return this.stopping.run(async () =>
      this.cancelled.emit(
        await this.store.cancel(this.order(), this.reason() || undefined),
      ),
    );
  }
}
