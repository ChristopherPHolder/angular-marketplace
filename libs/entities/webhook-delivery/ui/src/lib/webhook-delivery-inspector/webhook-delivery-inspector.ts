import { Component, booleanAttribute, input, signal } from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';

import { WebhookDelivery } from '@marketplace/entities/webhook-delivery/model';

import { WebhookDeliveryDetailPanel } from '../webhook-delivery-detail-panel/webhook-delivery-detail-panel';
import { WebhookDeliveryPrintSheet } from '../webhook-delivery-print-sheet/webhook-delivery-print-sheet';
import { WebhookDeliveryActivity } from '../webhook-delivery-activity/webhook-delivery-activity';
import { WebhookDeliveryFlow } from '../webhook-delivery-flow/webhook-delivery-flow';

/** More ways to look at one message. Nothing is open until somebody asks. */
@Component({
  selector: 'entity-webhook-delivery-inspector',
  imports: [
    TextPipe,
    WebhookDeliveryActivity,
    WebhookDeliveryDetailPanel,
    WebhookDeliveryFlow,
    WebhookDeliveryPrintSheet,
  ],
  templateUrl: './webhook-delivery-inspector.html',
  styleUrl: './webhook-delivery-inspector.scss',
})
export class WebhookDeliveryInspector {
  readonly webhookDelivery = input.required<WebhookDelivery>();
  /** Whether the page saves what the quick form changes. */
  readonly editable = input(false, { transform: booleanAttribute });

  protected readonly way = signal('');
}
