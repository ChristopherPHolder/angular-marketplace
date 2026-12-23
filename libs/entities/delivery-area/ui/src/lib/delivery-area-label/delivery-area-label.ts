import { Component, computed, input } from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Badge } from '@marketplace/design-system/badge';
import {
  DELIVERY_AREA_STATUSES,
  DeliveryArea,
  deliveryAreaOption,
} from '@marketplace/entities/delivery-area/model';

/** Where it stands, in a word and a color: served, paused. */
@Component({
  selector: 'entity-delivery-area-label',
  imports: [Badge, TextPipe],
  templateUrl: './delivery-area-label.html',
  styleUrl: './delivery-area-label.scss',
})
export class DeliveryAreaLabel {
  readonly deliveryArea = input.required<DeliveryArea>();

  protected readonly status = computed(() =>
    deliveryAreaOption(DELIVERY_AREA_STATUSES, this.deliveryArea().status),
  );
}
