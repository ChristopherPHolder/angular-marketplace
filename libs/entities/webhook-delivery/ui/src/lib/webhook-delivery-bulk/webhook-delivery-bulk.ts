import {
  Component,
  booleanAttribute,
  computed,
  input,
  output,
  signal,
} from '@angular/core';
import { NumberPipe, TextPipe } from '@marketplace/core/localization/ui';

import {
  WEBHOOK_DELIVERY_STATUSES,
  WebhookDelivery,
  nextWebhookDeliveryStatuses,
} from '@marketplace/entities/webhook-delivery/model';

import { WebhookDeliveryLabel } from '../webhook-delivery-label/webhook-delivery-label';
import { WebhookDeliveryTitlePipe } from '../webhook-delivery-title-pipe';

/** Tick several messages to take them out as a table or move them on together. */
@Component({
  selector: 'entity-webhook-delivery-bulk',
  imports: [
    NumberPipe,
    TextPipe,
    WebhookDeliveryLabel,
    WebhookDeliveryTitlePipe,
  ],
  templateUrl: './webhook-delivery-bulk.html',
  styleUrl: './webhook-delivery-bulk.scss',
})
export class WebhookDeliveryBulk {
  readonly webhookDeliveries = input.required<readonly WebhookDelivery[]>();
  /** Where one of them is, without the id. */
  readonly link = input<string>();
  /** Whether the page can move them on. */
  readonly editable = input(false, { transform: booleanAttribute });
  readonly moved = output<{
    readonly ids: readonly string[];
    readonly status: WebhookDelivery['status'];
  }>();

  protected readonly chosen = signal<ReadonlySet<string>>(new Set());
  protected readonly csv = signal('');
  /** What every chosen one may become. */
  protected readonly steps = computed(() => {
    const picked = this.webhookDeliveries().filter(({ id }) =>
      this.chosen().has(id),
    );
    return WEBHOOK_DELIVERY_STATUSES.filter(
      ({ value }) =>
        picked.length > 0 &&
        picked.every((one) => nextWebhookDeliveryStatuses(one).includes(value)),
    );
  });

  protected move(status: WebhookDelivery['status']): void {
    this.moved.emit({ ids: [...this.chosen()], status });
    this.none();
  }

  protected tick(id: string): void {
    const next = new Set(this.chosen());
    if (!next.delete(id)) next.add(id);
    this.chosen.set(next);
  }

  protected all(): void {
    this.chosen.set(new Set(this.webhookDeliveries().map(({ id }) => id)));
  }

  protected none(): void {
    this.chosen.set(new Set());
    this.csv.set('');
  }

  protected exportChosen(): void {
    const columns = [
      'id',
      'status',
      'nextAttemptAt',
      'createdAt',
      'topic',
    ] as const;
    const cell = (value: unknown) =>
      `"${(typeof value === 'object' ? JSON.stringify(value) : String(value ?? '')).replaceAll('"', '""')}"`;
    const rows = this.webhookDeliveries()
      .filter(({ id }) => this.chosen().has(id))
      .map((one) => columns.map((column) => cell(one[column])).join(','));
    this.csv.set([columns.join(','), ...rows].join('\n'));
  }
}
