import { KindViews } from '@marketplace/core/kinds/util';
import {
  WebhookDelivery,
  WEBHOOK_DELIVERY_KIND,
} from '@marketplace/entities/webhook-delivery/model';
import { WebhookDeliveryHighlight } from './webhook-delivery-highlight/webhook-delivery-highlight';

/** What only messages have, for the views and pages that all kinds share. */
export const WEBHOOK_DELIVERY_VIEWS: KindViews<WebhookDelivery> = {
  kind: WEBHOOK_DELIVERY_KIND,
  highlight: WebhookDeliveryHighlight,
};
