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
  PARTNER_STATUSES,
  Partner,
  nextPartnerStatuses,
} from '@marketplace/entities/partner/model';

import { PartnerLabel } from '../partner-label/partner-label';
import { PartnerTitlePipe } from '../partner-title-pipe';

/** Tick several partners to take them out as a table or move them on together. */
@Component({
  selector: 'entity-partner-bulk',
  imports: [NumberPipe, PartnerLabel, PartnerTitlePipe, TextPipe],
  templateUrl: './partner-bulk.html',
  styleUrl: './partner-bulk.scss',
})
export class PartnerBulk {
  readonly partners = input.required<readonly Partner[]>();
  /** Where one of them is, without the id. */
  readonly link = input<string>();
  /** Whether the page can move them on. */
  readonly editable = input(false, { transform: booleanAttribute });
  readonly moved = output<{
    readonly ids: readonly string[];
    readonly status: Partner['status'];
  }>();

  protected readonly chosen = signal<ReadonlySet<string>>(new Set());
  protected readonly csv = signal('');
  /** What every chosen one may become. */
  protected readonly steps = computed(() => {
    const picked = this.partners().filter(({ id }) => this.chosen().has(id));
    return PARTNER_STATUSES.filter(
      ({ value }) =>
        picked.length > 0 &&
        picked.every((one) => nextPartnerStatuses(one).includes(value)),
    );
  });

  protected move(status: Partner['status']): void {
    this.moved.emit({ ids: [...this.chosen()], status });
    this.none();
  }

  protected tick(id: string): void {
    const next = new Set(this.chosen());
    if (!next.delete(id)) next.add(id);
    this.chosen.set(next);
  }

  protected all(): void {
    this.chosen.set(new Set(this.partners().map(({ id }) => id)));
  }

  protected none(): void {
    this.chosen.set(new Set());
    this.csv.set('');
  }

  protected exportChosen(): void {
    const columns = [
      'id',
      'status',
      'kind',
      'level',
      'earned',
      'joinedAt',
      'commission',
    ] as const;
    const cell = (value: unknown) =>
      `"${(typeof value === 'object' ? JSON.stringify(value) : String(value ?? '')).replaceAll('"', '""')}"`;
    const rows = this.partners()
      .filter(({ id }) => this.chosen().has(id))
      .map((one) => columns.map((column) => cell(one[column])).join(','));
    this.csv.set([columns.join(','), ...rows].join('\n'));
  }
}
