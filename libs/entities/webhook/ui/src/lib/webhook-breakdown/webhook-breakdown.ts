import { Component, computed, input, signal } from '@angular/core';
import { NumberPipe, TextPipe } from '@marketplace/core/localization/ui';

import { WEBHOOK_STATUSES, Webhook } from '@marketplace/entities/webhook/model';

/** How many webhooks there are of each kind and what they add up to. */
@Component({
  selector: 'entity-webhook-breakdown',
  imports: [NumberPipe, TextPipe],
  templateUrl: './webhook-breakdown.html',
  styleUrl: './webhook-breakdown.scss',
})
export class WebhookBreakdown {
  readonly webhooks = input.required<readonly Webhook[]>();
  /** Where one of them is, without the id. */
  readonly link = input<string>();

  protected readonly by = signal<'status'>('status');
  protected readonly rows = computed(() => {
    const by = this.by();
    const options: readonly { value: string; label: string }[] =
      WEBHOOK_STATUSES;
    const all = this.webhooks();
    return options.map(({ value, label }) => {
      const found = all.filter((one) => one[by] === value);
      return {
        value,
        label,
        count: found.length,
        share: all.length ? found.length / all.length : 0,
        sum: found.reduce((total, one) => total + (one.failuresInARow ?? 0), 0),
      };
    });
  });
}
