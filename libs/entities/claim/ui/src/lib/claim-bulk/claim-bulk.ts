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
  CLAIM_STATUSES,
  Claim,
  nextClaimStatuses,
} from '@marketplace/entities/claim/model';

import { ClaimLabel } from '../claim-label/claim-label';
import { ClaimTitlePipe } from '../claim-title-pipe';

/** Tick several claims to take them out as a table or move them on together. */
@Component({
  selector: 'entity-claim-bulk',
  imports: [ClaimLabel, ClaimTitlePipe, NumberPipe, TextPipe],
  templateUrl: './claim-bulk.html',
  styleUrl: './claim-bulk.scss',
})
export class ClaimBulk {
  readonly claims = input.required<readonly Claim[]>();
  /** Where one of them is, without the id. */
  readonly link = input<string>();
  /** Whether the page can move them on. */
  readonly editable = input(false, { transform: booleanAttribute });
  readonly moved = output<{
    readonly ids: readonly string[];
    readonly status: Claim['status'];
  }>();

  protected readonly chosen = signal<ReadonlySet<string>>(new Set());
  protected readonly csv = signal('');
  /** What every chosen one may become. */
  protected readonly steps = computed(() => {
    const picked = this.claims().filter(({ id }) => this.chosen().has(id));
    return CLAIM_STATUSES.filter(
      ({ value }) =>
        picked.length > 0 &&
        picked.every((one) => nextClaimStatuses(one).includes(value)),
    );
  });

  protected move(status: Claim['status']): void {
    this.moved.emit({ ids: [...this.chosen()], status });
    this.none();
  }

  protected tick(id: string): void {
    const next = new Set(this.chosen());
    if (!next.delete(id)) next.add(id);
    this.chosen.set(next);
  }

  protected all(): void {
    this.chosen.set(new Set(this.claims().map(({ id }) => id)));
  }

  protected none(): void {
    this.chosen.set(new Set());
    this.csv.set('');
  }

  protected exportChosen(): void {
    const columns = [
      'id',
      'status',
      'reason',
      'wish',
      'amount',
      'answerBy',
      'openedAt',
    ] as const;
    const cell = (value: unknown) =>
      `"${(typeof value === 'object' ? JSON.stringify(value) : String(value ?? '')).replaceAll('"', '""')}"`;
    const rows = this.claims()
      .filter(({ id }) => this.chosen().has(id))
      .map((one) => columns.map((column) => cell(one[column])).join(','));
    this.csv.set([columns.join(','), ...rows].join('\n'));
  }
}
