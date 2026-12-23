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
  POLICY_STATUSES,
  Policy,
  nextPolicyStatuses,
} from '@marketplace/entities/policy/model';

import { PolicyLabel } from '../policy-label/policy-label';
import { PolicyTitlePipe } from '../policy-title-pipe';

/** Tick several policies to take them out as a table or move them on together. */
@Component({
  selector: 'entity-policy-bulk',
  imports: [NumberPipe, PolicyLabel, PolicyTitlePipe, TextPipe],
  templateUrl: './policy-bulk.html',
  styleUrl: './policy-bulk.scss',
})
export class PolicyBulk {
  readonly policies = input.required<readonly Policy[]>();
  /** Where one of them is, without the id. */
  readonly link = input<string>();
  /** Whether the page can move them on. */
  readonly editable = input(false, { transform: booleanAttribute });
  readonly moved = output<{
    readonly ids: readonly string[];
    readonly status: Policy['status'];
  }>();

  protected readonly chosen = signal<ReadonlySet<string>>(new Set());
  protected readonly csv = signal('');
  /** What every chosen one may become. */
  protected readonly steps = computed(() => {
    const picked = this.policies().filter(({ id }) => this.chosen().has(id));
    return POLICY_STATUSES.filter(
      ({ value }) =>
        picked.length > 0 &&
        picked.every((one) => nextPolicyStatuses(one).includes(value)),
    );
  });

  protected move(status: Policy['status']): void {
    this.moved.emit({ ids: [...this.chosen()], status });
    this.none();
  }

  protected tick(id: string): void {
    const next = new Set(this.chosen());
    if (!next.delete(id)) next.add(id);
    this.chosen.set(next);
  }

  protected all(): void {
    this.chosen.set(new Set(this.policies().map(({ id }) => id)));
  }

  protected none(): void {
    this.chosen.set(new Set());
    this.csv.set('');
  }

  protected exportChosen(): void {
    const columns = [
      'id',
      'status',
      'area',
      'version',
      'effectiveAt',
      'reviewAt',
      'title',
    ] as const;
    const cell = (value: unknown) =>
      `"${(typeof value === 'object' ? JSON.stringify(value) : String(value ?? '')).replaceAll('"', '""')}"`;
    const rows = this.policies()
      .filter(({ id }) => this.chosen().has(id))
      .map((one) => columns.map((column) => cell(one[column])).join(','));
    this.csv.set([columns.join(','), ...rows].join('\n'));
  }
}
