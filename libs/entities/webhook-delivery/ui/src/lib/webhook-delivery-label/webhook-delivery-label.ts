import { Component, computed, input } from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Badge } from '@marketplace/design-system/badge';
import {
  WEBHOOK_DELIVERY_STATUSES,
  WebhookDelivery,
  webhookDeliveryOption,
} from '@marketplace/entities/webhook-delivery/model';

/** Where it stands, in a word and a color: waiting, trying again, delivered, given up. */
@Component({
  selector: 'entity-webhook-delivery-label',
  imports: [Badge, TextPipe],
  templateUrl: './webhook-delivery-label.html',
  styleUrl: './webhook-delivery-label.scss',
})
export class WebhookDeliveryLabel {
  readonly webhookDelivery = input.required<WebhookDelivery>();

  protected readonly status = computed(() =>
    webhookDeliveryOption(
      WEBHOOK_DELIVERY_STATUSES,
      this.webhookDelivery().status,
    ),
  );
}
