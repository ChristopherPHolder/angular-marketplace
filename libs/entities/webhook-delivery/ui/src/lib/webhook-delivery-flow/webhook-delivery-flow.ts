import { Component, computed, input, linkedSignal } from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';

import {
  WEBHOOK_DELIVERY_STATUSES,
  WebhookDelivery,
  nextWebhookDeliveryStatuses,
} from '@marketplace/entities/webhook-delivery/model';

/** Every status one message can have, where it is now and what may come next. */
@Component({
  selector: 'entity-webhook-delivery-flow',
  imports: [TextPipe],
  templateUrl: './webhook-delivery-flow.html',
  styleUrl: './webhook-delivery-flow.scss',
})
export class WebhookDeliveryFlow {
  readonly webhookDelivery = input.required<WebhookDelivery>();

  protected readonly looking = linkedSignal(
    () => this.webhookDelivery().status,
  );
  protected readonly steps = computed(() => {
    const next = nextWebhookDeliveryStatuses(this.webhookDelivery());
    return WEBHOOK_DELIVERY_STATUSES.map((status) => ({
      ...status,
      isCurrent: status.value === this.webhookDelivery().status,
      isNext: next.includes(status.value),
    }));
  });
  protected readonly after = computed(() => {
    const next = nextWebhookDeliveryStatuses({
      ...this.webhookDelivery(),
      status: this.looking(),
    });
    return WEBHOOK_DELIVERY_STATUSES.filter(({ value }) =>
      next.includes(value),
    );
  });
}
