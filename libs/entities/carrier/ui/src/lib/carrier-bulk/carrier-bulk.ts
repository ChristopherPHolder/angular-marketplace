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
  CARRIER_STATUSES,
  Carrier,
  nextCarrierStatuses,
} from '@marketplace/entities/carrier/model';

import { CarrierLabel } from '../carrier-label/carrier-label';
import { CarrierTitlePipe } from '../carrier-title-pipe';

/** Tick several carriers to take them out as a table or move them on together. */
@Component({
  selector: 'entity-carrier-bulk',
  imports: [CarrierLabel, CarrierTitlePipe, NumberPipe, TextPipe],
  templateUrl: './carrier-bulk.html',
  styleUrl: './carrier-bulk.scss',
})
export class CarrierBulk {
  readonly carriers = input.required<readonly Carrier[]>();
  /** Where one of them is, without the id. */
  readonly link = input<string>();
  /** Whether the page can move them on. */
  readonly editable = input(false, { transform: booleanAttribute });
  readonly moved = output<{
    readonly ids: readonly string[];
    readonly status: Carrier['status'];
  }>();

  protected readonly chosen = signal<ReadonlySet<string>>(new Set());
  protected readonly csv = signal('');
  /** What every chosen one may become. */
  protected readonly steps = computed(() => {
    const picked = this.carriers().filter(({ id }) => this.chosen().has(id));
    return CARRIER_STATUSES.filter(
      ({ value }) =>
        picked.length > 0 &&
        picked.every((one) => nextCarrierStatuses(one).includes(value)),
    );
  });

  protected move(status: Carrier['status']): void {
    this.moved.emit({ ids: [...this.chosen()], status });
    this.none();
  }

  protected tick(id: string): void {
    const next = new Set(this.chosen());
    if (!next.delete(id)) next.add(id);
    this.chosen.set(next);
  }

  protected all(): void {
    this.chosen.set(new Set(this.carriers().map(({ id }) => id)));
  }

  protected none(): void {
    this.chosen.set(new Set());
    this.csv.set('');
  }

  protected exportChosen(): void {
    const columns = [
      'id',
      'status',
      'maxWeight',
      'onTime',
      'tracking',
      'name',
      'code',
    ] as const;
    const cell = (value: unknown) =>
      `"${(typeof value === 'object' ? JSON.stringify(value) : String(value ?? '')).replaceAll('"', '""')}"`;
    const rows = this.carriers()
      .filter(({ id }) => this.chosen().has(id))
      .map((one) => columns.map((column) => cell(one[column])).join(','));
    this.csv.set([columns.join(','), ...rows].join('\n'));
  }
}
