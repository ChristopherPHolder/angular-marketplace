import { Component, computed, inject, input } from '@angular/core';
import { Actions } from '@marketplace/core/actions/util';
import {
  AgoPipe,
  AmountPipe,
  DatePipe,
  TextPipe,
} from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { Avatar } from '@marketplace/design-system/avatar';
import { Badge } from '@marketplace/design-system/badge';
import { Button } from '@marketplace/design-system/button';
import { Icon } from '@marketplace/design-system/icon';
import { Image } from '@marketplace/design-system/image';
import { Customer } from '@marketplace/insights/customers/util';

/** One customer: how often, how much, what, and what to do about it. */
@Component({
  selector: 'insights-customer-row',
  imports: [
    AgoPipe,
    AmountPipe,
    Avatar,
    Badge,
    Button,
    DatePipe,
    Icon,
    Image,
    MarketLink,
    TextPipe,
  ],
  templateUrl: './customer-row.html',
  styleUrl: './customer-row.scss',
})
export class CustomerRow {
  private readonly actions = inject(Actions);

  readonly customer = input.required<Customer>();
  /** What the best one spent, so the others can be compared with it. */
  readonly most = input.required<number>();
  /** Whether there is a page with what was sold. */
  readonly hasSales = input(false);

  protected readonly canWrite = computed(() =>
    this.actions.isAvailable('message.start'),
  );
  protected readonly share = computed(() =>
    this.most() ? this.customer().spent / this.most() : 0,
  );

  protected write(): void {
    const { id: userId, lastOrderId: orderId } = this.customer();
    void this.actions.run({
      name: 'message.start',
      params: { orderId, userId },
    });
  }
}
