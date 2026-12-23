import { Pipe, PipeTransform } from '@angular/core';
import {
  WebhookDelivery,
  webhookDeliveryTitle,
} from '@marketplace/entities/webhook-delivery/model';

/** What it is called: `{{ webhookDelivery | webhookDeliveryTitle }}`. Nothing while there is none. */
@Pipe({ name: 'webhookDeliveryTitle' })
export class WebhookDeliveryTitlePipe implements PipeTransform {
  transform(webhookDelivery: WebhookDelivery | null | undefined): string {
    return webhookDelivery ? webhookDeliveryTitle(webhookDelivery) : '';
  }
}
