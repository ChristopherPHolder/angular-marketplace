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
  TICKET_STATUSES,
  Ticket,
  nextTicketStatuses,
} from '@marketplace/entities/ticket/model';

import { TicketLabel } from '../ticket-label/ticket-label';
import { TicketTitlePipe } from '../ticket-title-pipe';

/** Tick several tickets to take them out as a table or move them on together. */
@Component({
  selector: 'entity-ticket-bulk',
  imports: [NumberPipe, TextPipe, TicketLabel, TicketTitlePipe],
  templateUrl: './ticket-bulk.html',
  styleUrl: './ticket-bulk.scss',
})
export class TicketBulk {
  readonly tickets = input.required<readonly Ticket[]>();
  /** Where one of them is, without the id. */
  readonly link = input<string>();
  /** Whether the page can move them on. */
  readonly editable = input(false, { transform: booleanAttribute });
  readonly moved = output<{
    readonly ids: readonly string[];
    readonly status: Ticket['status'];
  }>();

  protected readonly chosen = signal<ReadonlySet<string>>(new Set());
  protected readonly csv = signal('');
  /** What every chosen one may become. */
  protected readonly steps = computed(() => {
    const picked = this.tickets().filter(({ id }) => this.chosen().has(id));
    return TICKET_STATUSES.filter(
      ({ value }) =>
        picked.length > 0 &&
        picked.every((one) => nextTicketStatuses(one).includes(value)),
    );
  });

  protected move(status: Ticket['status']): void {
    this.moved.emit({ ids: [...this.chosen()], status });
    this.none();
  }

  protected tick(id: string): void {
    const next = new Set(this.chosen());
    if (!next.delete(id)) next.add(id);
    this.chosen.set(next);
  }

  protected all(): void {
    this.chosen.set(new Set(this.tickets().map(({ id }) => id)));
  }

  protected none(): void {
    this.chosen.set(new Set());
    this.csv.set('');
  }

  protected exportChosen(): void {
    const columns = [
      'id',
      'status',
      'channel',
      'paidWith',
      'price',
      'bookedAt',
      'reservedUntil',
    ] as const;
    const cell = (value: unknown) =>
      `"${(typeof value === 'object' ? JSON.stringify(value) : String(value ?? '')).replaceAll('"', '""')}"`;
    const rows = this.tickets()
      .filter(({ id }) => this.chosen().has(id))
      .map((one) => columns.map((column) => cell(one[column])).join(','));
    this.csv.set([columns.join(','), ...rows].join('\n'));
  }
}
