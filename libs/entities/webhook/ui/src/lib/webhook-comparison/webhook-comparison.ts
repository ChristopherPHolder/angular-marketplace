import { Component, computed, input, signal } from '@angular/core';
import {
  DatePipe,
  NumberPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';

import { Webhook } from '@marketplace/entities/webhook/model';
import { MarketLink } from '@marketplace/core/navigation/ui';

import { WebhookTitlePipe } from '../webhook-title-pipe';

/** Up to four webhooks next to each other, with what differs and what is highest. */
@Component({
  selector: 'entity-webhook-comparison',
  imports: [DatePipe, MarketLink, NumberPipe, TextPipe, WebhookTitlePipe],
  templateUrl: './webhook-comparison.html',
  styleUrl: './webhook-comparison.scss',
})
export class WebhookComparison {
  readonly webhooks = input.required<readonly Webhook[]>();
  /** Where one of them is, without the id. */
  readonly link = input<string>();

  private readonly choice = signal<readonly string[] | undefined>(undefined);
  protected readonly picked = computed(
    () =>
      this.choice() ??
      this.webhooks()
        .slice(0, 2)
        .map(({ id }) => id),
  );
  protected readonly compared = computed(() =>
    this.webhooks().filter(({ id }) => this.picked().includes(id)),
  );
  protected readonly onlyDifferent = signal(false);
  protected readonly highest = computed(() => ({
    failuresInARow: [...this.compared()].sort(
      (a, b) => (b.failuresInARow ?? 0) - (a.failuresInARow ?? 0),
    )[0]?.id,
    successRate: [...this.compared()].sort(
      (a, b) => (b.successRate ?? 0) - (a.successRate ?? 0),
    )[0]?.id,
  }));

  protected pick(id: string): void {
    const picked = this.picked();
    this.choice.set(
      picked.includes(id)
        ? picked.filter((one) => one !== id)
        : [...picked, id],
    );
  }

  protected differs(field: keyof Webhook): boolean {
    return (
      new Set(this.compared().map((one) => JSON.stringify(one[field]))).size > 1
    );
  }
}
