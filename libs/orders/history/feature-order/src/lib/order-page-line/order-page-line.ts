import {
  Component,
  booleanAttribute,
  computed,
  inject,
  input,
} from '@angular/core';
import { Actions } from '@marketplace/core/actions/util';
import {
  MoneyPipe,
  NumberPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { Button } from '@marketplace/design-system/button';
import { Icon } from '@marketplace/design-system/icon';
import { Image } from '@marketplace/design-system/image';
import { Link } from '@marketplace/design-system/link';
import { OrderLine, orderSubtotal } from '@marketplace/entities/order/model';

/** One thing in the order. It can be bought again, and reviewed once it is here. */
@Component({
  selector: 'orders-order-page-line',
  imports: [
    Button,
    Icon,
    Image,
    Link,
    MarketLink,
    MoneyPipe,
    NumberPipe,
    TextPipe,
  ],
  templateUrl: './order-page-line.html',
  styleUrl: './order-page-line.scss',
})
export class OrderPageLine {
  protected readonly actions = inject(Actions);

  readonly line = input.required<OrderLine>();
  /** Its buyer has it, so they can say how it is. */
  readonly arrived = input(false, { transform: booleanAttribute });

  protected readonly sum = computed(() =>
    orderSubtotal([this.line()], this.line().price.currency),
  );

  protected run(name: 'bag.add' | 'review.write'): void {
    const { listingId, variant } = this.line();
    const params = { listingId, ...(variant && { variant }) };
    void this.actions.run({ name, params });
  }
}
