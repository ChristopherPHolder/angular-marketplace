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
  CONTRACT_STATUSES,
  Contract,
  nextContractStatuses,
} from '@marketplace/entities/contract/model';

import { ContractLabel } from '../contract-label/contract-label';
import { ContractTitlePipe } from '../contract-title-pipe';

/** Tick several contracts to take them out as a table or move them on together. */
@Component({
  selector: 'entity-contract-bulk',
  imports: [ContractLabel, ContractTitlePipe, NumberPipe, TextPipe],
  templateUrl: './contract-bulk.html',
  styleUrl: './contract-bulk.scss',
})
export class ContractBulk {
  readonly contracts = input.required<readonly Contract[]>();
  /** Where one of them is, without the id. */
  readonly link = input<string>();
  /** Whether the page can move them on. */
  readonly editable = input(false, { transform: booleanAttribute });
  readonly moved = output<{
    readonly ids: readonly string[];
    readonly status: Contract['status'];
  }>();

  protected readonly chosen = signal<ReadonlySet<string>>(new Set());
  protected readonly csv = signal('');
  /** What every chosen one may become. */
  protected readonly steps = computed(() => {
    const picked = this.contracts().filter(({ id }) => this.chosen().has(id));
    return CONTRACT_STATUSES.filter(
      ({ value }) =>
        picked.length > 0 &&
        picked.every((one) => nextContractStatuses(one).includes(value)),
    );
  });

  protected move(status: Contract['status']): void {
    this.moved.emit({ ids: [...this.chosen()], status });
    this.none();
  }

  protected tick(id: string): void {
    const next = new Set(this.chosen());
    if (!next.delete(id)) next.add(id);
    this.chosen.set(next);
  }

  protected all(): void {
    this.chosen.set(new Set(this.contracts().map(({ id }) => id)));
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
      'value',
      'startsAt',
      'endsAt',
      'noticeDays',
    ] as const;
    const cell = (value: unknown) =>
      `"${(typeof value === 'object' ? JSON.stringify(value) : String(value ?? '')).replaceAll('"', '""')}"`;
    const rows = this.contracts()
      .filter(({ id }) => this.chosen().has(id))
      .map((one) => columns.map((column) => cell(one[column])).join(','));
    this.csv.set([columns.join(','), ...rows].join('\n'));
  }
}
