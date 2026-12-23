import { Component, input } from '@angular/core';

import { Badge } from '@marketplace/design-system/badge';
import { DeliveryArea } from '@marketplace/entities/delivery-area/model';

/** What people look for in a delivery area. Every larger view has it in it. */
@Component({
  selector: 'entity-delivery-area-highlight',
  imports: [Badge],
  templateUrl: './delivery-area-highlight.html',
  styleUrl: './delivery-area-highlight.scss',
})
export class DeliveryAreaHighlight {
  readonly deliveryArea = input.required<DeliveryArea>();
}
