import { Component, computed, input } from '@angular/core';
import { MoneyPipe, TextPipe } from '@marketplace/core/localization/ui';
import { Image } from '@marketplace/design-system/image';
import { Order, orderItemCount } from '@marketplace/entities/order/model';

/** What people look for in an order. Cards, headers and hover cards share it. */
@Component({
  selector: 'entity-order-highlight',
  imports: [Image, MoneyPipe, TextPipe],
  templateUrl: './order-highlight.html',
  styleUrl: './order-highlight.scss',
})
export class OrderHighlight {
  readonly order = input.required<Order>();

  protected readonly count = computed(() => orderItemCount(this.order()));
}
