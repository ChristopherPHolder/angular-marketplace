import { Component, input } from '@angular/core';
import { DatePipe, TextPipe } from '@marketplace/core/localization/ui';
import { Icon } from '@marketplace/design-system/icon';
import { WebhookDelivery } from '@marketplace/entities/webhook-delivery/model';

/** What people look for in a message. `<core-kind-highlight>` styles it. */
@Component({
  selector: 'entity-webhook-delivery-highlight',
  imports: [DatePipe, Icon, TextPipe],
  templateUrl: './webhook-delivery-highlight.html',
})
export class WebhookDeliveryHighlight {
  readonly webhookDelivery = input.required<WebhookDelivery>();
}
