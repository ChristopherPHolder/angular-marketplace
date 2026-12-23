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
  PAYMENT_STATUSES,
  Payment,
  nextPaymentStatuses,
} from '@marketplace/entities/payment/model';

import { PaymentLabel } from '../payment-label/payment-label';
import { PaymentTitlePipe } from '../payment-title-pipe';

/** Tick several payments to take them out as a table or move them on together. */
@Component({
  selector: 'entity-payment-bulk',
  imports: [NumberPipe, PaymentLabel, PaymentTitlePipe, TextPipe],
  templateUrl: './payment-bulk.html',
  styleUrl: './payment-bulk.scss',
})
export class PaymentBulk {
  readonly payments = input.required<readonly Payment[]>();
  /** Where one of them is, without the id. */
  readonly link = input<string>();
  /** Whether the page can move them on. */
  readonly editable = input(false, { transform: booleanAttribute });
  readonly moved = output<{
    readonly ids: readonly string[];
    readonly status: Payment['status'];
  }>();

  protected readonly chosen = signal<ReadonlySet<string>>(new Set());
  protected readonly csv = signal('');
  /** What every chosen one may become. */
  protected readonly steps = computed(() => {
    const picked = this.payments().filter(({ id }) => this.chosen().has(id));
    return PAYMENT_STATUSES.filter(
      ({ value }) =>
        picked.length > 0 &&
        picked.every((one) => nextPaymentStatuses(one).includes(value)),
    );
  });

  protected move(status: Payment['status']): void {
    this.moved.emit({ ids: [...this.chosen()], status });
    this.none();
  }

  protected tick(id: string): void {
    const next = new Set(this.chosen());
    if (!next.delete(id)) next.add(id);
    this.chosen.set(next);
  }

  protected all(): void {
    this.chosen.set(new Set(this.payments().map(({ id }) => id)));
  }

  protected none(): void {
    this.chosen.set(new Set());
    this.csv.set('');
  }

  protected exportChosen(): void {
    const columns = [
      'id',
      'status',
      'purpose',
      'method',
      'amount',
      'createdAt',
      'refunded',
    ] as const;
    const cell = (value: unknown) =>
      `"${(typeof value === 'object' ? JSON.stringify(value) : String(value ?? '')).replaceAll('"', '""')}"`;
    const rows = this.payments()
      .filter(({ id }) => this.chosen().has(id))
      .map((one) => columns.map((column) => cell(one[column])).join(','));
    this.csv.set([columns.join(','), ...rows].join('\n'));
  }
}
