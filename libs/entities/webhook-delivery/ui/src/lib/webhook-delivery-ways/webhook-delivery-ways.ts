import {
  Component,
  booleanAttribute,
  input,
  output,
  signal,
} from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';

import { WebhookDelivery } from '@marketplace/entities/webhook-delivery/model';

import { WebhookDeliveryBoard } from '../webhook-delivery-board/webhook-delivery-board';
import { WebhookDeliveryMonth } from '../webhook-delivery-month/webhook-delivery-month';
import { WebhookDeliveryTimeline } from '../webhook-delivery-timeline/webhook-delivery-timeline';
import { WebhookDeliveryBreakdown } from '../webhook-delivery-breakdown/webhook-delivery-breakdown';
import { WebhookDeliveryListSheet } from '../webhook-delivery-list-sheet/webhook-delivery-list-sheet';
import { WebhookDeliveryBulk } from '../webhook-delivery-bulk/webhook-delivery-bulk';

/** The messages of a page, seen the way somebody picks. What is put inside is the usual list. */
@Component({
  selector: 'entity-webhook-delivery-ways',
  imports: [
    TextPipe,
    WebhookDeliveryBoard,
    WebhookDeliveryBreakdown,
    WebhookDeliveryBulk,
    WebhookDeliveryListSheet,
    WebhookDeliveryMonth,
    WebhookDeliveryTimeline,
  ],
  templateUrl: './webhook-delivery-ways.html',
  styleUrl: './webhook-delivery-ways.scss',
})
export class WebhookDeliveryWays {
  readonly webhookDeliveries = input.required<readonly WebhookDelivery[]>();
  /** Where one of them is, without the id. */
  readonly link = input<string>();
  /** Whether the page can move them on. */
  readonly editable = input(false, { transform: booleanAttribute });
  readonly moved = output<{
    readonly ids: readonly string[];
    readonly status: WebhookDelivery['status'];
  }>();

  protected readonly way = signal('list');
}
