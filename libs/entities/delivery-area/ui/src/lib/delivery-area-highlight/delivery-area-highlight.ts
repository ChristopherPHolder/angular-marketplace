import { Component, input } from '@angular/core';

import { Badge } from '@marketplace/design-system/badge';
import { DeliveryArea } from '@marketplace/entities/delivery-area/model';

/** What people look for in a delivery area. `<core-kind-highlight>` styles it. */
@Component({
  selector: 'entity-delivery-area-highlight',
  imports: [Badge],
  templateUrl: './delivery-area-highlight.html',
})
export class DeliveryAreaHighlight {
  readonly deliveryArea = input.required<DeliveryArea>();
}
