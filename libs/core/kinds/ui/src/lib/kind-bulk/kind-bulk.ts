import {
  Component,
  booleanAttribute,
  computed,
  input,
  output,
  signal,
} from '@angular/core';
import {
  Kind,
  Thing,
  statusField,
  tellingFields,
  valueOf,
} from '@marketplace/core/kinds/util';
import { NumberPipe, TextPipe } from '@marketplace/core/localization/ui';
import { KindLabel } from '../kind-label/kind-label';

/** Several that become something else together. */
export interface Moved {
  readonly ids: readonly string[];
  readonly status: string;
}

const cell = (value: unknown) =>
  `"${(typeof value === 'object' ? JSON.stringify(value) : String(value ?? '')).replaceAll('"', '""')}"`;

/** Tick several to take them out as a table, or to move them on together. */
@Component({
  selector: 'core-kind-bulk',
  imports: [KindLabel, NumberPipe, TextPipe],
  templateUrl: './kind-bulk.html',
  styleUrl: './kind-bulk.scss',
})
export class KindBulk<T extends Thing> {
  readonly kind = input.required<Kind<T>>();
  readonly all = input.required<readonly T[]>();
  /** Where one of them is, without the id. */
  readonly link = input<string>();

  /** Whether the page can move them on. */
  readonly editable = input(false, { transform: booleanAttribute });
  readonly moved = output<Moved>();

  protected readonly chosen = signal<ReadonlySet<string>>(new Set());
  protected readonly csv = signal('');
  /** What every chosen one may become. */
  protected readonly steps = computed(() => {
    const kind = this.kind();
    const picked = this.all().filter(({ id }) => this.chosen().has(id));
    return (kind.statuses ?? []).filter(
      ({ value }) =>
        picked.length > 0 &&
        picked.every((one) => kind.nextOf(one).includes(value)),
    );
  });

  protected move(status: string): void {
    this.moved.emit({ ids: [...this.chosen()], status });
    this.chooseNone();
  }

  protected tick(id: string): void {
    const next = new Set(this.chosen());
    if (!next.delete(id)) next.add(id);
    this.chosen.set(next);
  }

  protected chooseAll(): void {
    this.chosen.set(new Set(this.all().map(({ id }) => id)));
  }

  protected chooseNone(): void {
    this.chosen.set(new Set());
    this.csv.set('');
  }

  protected exportChosen(): void {
    const kind = this.kind();
    const fields = [statusField(kind), ...tellingFields(kind, 5)];
    const columns = [
      ...new Set(['id', ...fields.flatMap((field) => field?.name ?? [])]),
    ];
    const rows = this.all()
      .filter(({ id }) => this.chosen().has(id))
      .map((one) => columns.map((column) => cell(valueOf(one, column))).join());
    this.csv.set([columns.join(), ...rows].join('\n'));
  }
}
