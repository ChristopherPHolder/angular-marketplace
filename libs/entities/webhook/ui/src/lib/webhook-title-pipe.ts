import { Pipe, PipeTransform } from '@angular/core';
import { Webhook, webhookTitle } from '@marketplace/entities/webhook/model';

/** What it is called: `{{ webhook | webhookTitle }}`. Nothing while there is none. */
@Pipe({ name: 'webhookTitle' })
export class WebhookTitlePipe implements PipeTransform {
  transform(webhook: Webhook | null | undefined): string {
    return webhook ? webhookTitle(webhook) : '';
  }
}
