import { Component, input } from '@angular/core';
import { DatePipe, TextPipe } from '@marketplace/core/localization/ui';

import { WebhookDelivery } from '@marketplace/entities/webhook-delivery/model';

import { WebhookDeliveryLabel } from '../webhook-delivery-label/webhook-delivery-label';
import { WebhookDeliveryTitlePipe } from '../webhook-delivery-title-pipe';

/** One message on a sheet of paper, with room to sign. */
@Component({
  selector: 'entity-webhook-delivery-print-sheet',
  imports: [DatePipe, TextPipe, WebhookDeliveryLabel, WebhookDeliveryTitlePipe],
  templateUrl: './webhook-delivery-print-sheet.html',
  styleUrl: './webhook-delivery-print-sheet.scss',
})
export class WebhookDeliveryPrintSheet {
  readonly webhookDelivery = input.required<WebhookDelivery>();

  protected print(): void {
    globalThis.print?.();
  }
}
