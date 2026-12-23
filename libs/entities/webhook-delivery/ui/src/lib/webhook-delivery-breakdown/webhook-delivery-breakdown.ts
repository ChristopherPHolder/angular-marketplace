import { Component, computed, input, signal } from '@angular/core';
import { NumberPipe, TextPipe } from '@marketplace/core/localization/ui';

import {
  WEBHOOK_DELIVERY_STATUSES,
  WebhookDelivery,
} from '@marketplace/entities/webhook-delivery/model';

/** How many messages there are of each kind. */
@Component({
  selector: 'entity-webhook-delivery-breakdown',
  imports: [NumberPipe, TextPipe],
  templateUrl: './webhook-delivery-breakdown.html',
  styleUrl: './webhook-delivery-breakdown.scss',
})
export class WebhookDeliveryBreakdown {
  readonly webhookDeliveries = input.required<readonly WebhookDelivery[]>();
  /** Where one of them is, without the id. */
  readonly link = input<string>();

  protected readonly by = signal<'status'>('status');
  protected readonly rows = computed(() => {
    const by = this.by();
    const options: readonly { value: string; label: string }[] =
      WEBHOOK_DELIVERY_STATUSES;
    const all = this.webhookDeliveries();
    return options.map(({ value, label }) => {
      const found = all.filter((one) => one[by] === value);
      return {
        value,
        label,
        count: found.length,
        share: all.length ? found.length / all.length : 0,
      };
    });
  });
}
