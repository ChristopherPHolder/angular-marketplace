import { Component, input } from '@angular/core';
import {
  DatePipe,
  NumberPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';

import { WebhookDelivery } from '@marketplace/entities/webhook-delivery/model';

import { WebhookDeliveryTitlePipe } from '../webhook-delivery-title-pipe';

/** All messages as one table for paper, with sums below. */
@Component({
  selector: 'entity-webhook-delivery-list-sheet',
  imports: [DatePipe, NumberPipe, TextPipe, WebhookDeliveryTitlePipe],
  templateUrl: './webhook-delivery-list-sheet.html',
  styleUrl: './webhook-delivery-list-sheet.scss',
})
export class WebhookDeliveryListSheet {
  readonly webhookDeliveries = input.required<readonly WebhookDelivery[]>();
  /** Where one of them is, without the id. */
  readonly link = input<string>();

  protected print(): void {
    globalThis.print?.();
  }
}
