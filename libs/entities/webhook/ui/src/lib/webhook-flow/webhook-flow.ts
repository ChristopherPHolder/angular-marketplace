import { Component, computed, input, linkedSignal } from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';

import {
  WEBHOOK_STATUSES,
  Webhook,
  nextWebhookStatuses,
} from '@marketplace/entities/webhook/model';

/** Every status one webhook can have, where it is now and what may come next. */
@Component({
  selector: 'entity-webhook-flow',
  imports: [TextPipe],
  templateUrl: './webhook-flow.html',
  styleUrl: './webhook-flow.scss',
})
export class WebhookFlow {
  readonly webhook = input.required<Webhook>();

  protected readonly looking = linkedSignal(() => this.webhook().status);
  protected readonly steps = computed(() => {
    const next = nextWebhookStatuses(this.webhook());
    return WEBHOOK_STATUSES.map((status) => ({
      ...status,
      isCurrent: status.value === this.webhook().status,
      isNext: next.includes(status.value),
    }));
  });
  protected readonly after = computed(() => {
    const next = nextWebhookStatuses({
      ...this.webhook(),
      status: this.looking(),
    });
    return WEBHOOK_STATUSES.filter(({ value }) => next.includes(value));
  });
}
