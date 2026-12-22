import { Component, computed, input } from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Badge } from '@marketplace/design-system/badge';
import {
  ORDER_STATUSES,
  Order,
  orderOption,
} from '@marketplace/entities/order/model';

/** Where it stands, in a word and a color: ordered, paid, being prepared, ready for pickup, on its way, delivered, returned, cancelled. */
@Component({
  selector: 'entity-order-label',
  imports: [Badge, TextPipe],
  templateUrl: './order-label.html',
  styleUrl: './order-label.scss',
})
export class OrderLabel {
  readonly order = input.required<Order>();

  protected readonly status = computed(() =>
    orderOption(ORDER_STATUSES, this.order().status),
  );
}
