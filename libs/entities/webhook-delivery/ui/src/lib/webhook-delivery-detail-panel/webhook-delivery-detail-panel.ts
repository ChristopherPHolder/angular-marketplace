import { Component, input, signal } from '@angular/core';
import { DatePipe, TextPipe } from '@marketplace/core/localization/ui';

import { WebhookDelivery } from '@marketplace/entities/webhook-delivery/model';

import { WebhookDeliveryTitlePipe } from '../webhook-delivery-title-pipe';

/** Everything about one message beside a list, in groups that fold. */
@Component({
  selector: 'entity-webhook-delivery-detail-panel',
  imports: [DatePipe, TextPipe, WebhookDeliveryTitlePipe],
  templateUrl: './webhook-delivery-detail-panel.html',
  styleUrl: './webhook-delivery-detail-panel.scss',
})
export class WebhookDeliveryDetailPanel {
  readonly webhookDelivery = input.required<WebhookDelivery>();

  protected readonly copied = signal(false);

  protected async copy(): Promise<void> {
    await globalThis.navigator?.clipboard?.writeText(this.webhookDelivery().id);
    this.copied.set(true);
  }
}
