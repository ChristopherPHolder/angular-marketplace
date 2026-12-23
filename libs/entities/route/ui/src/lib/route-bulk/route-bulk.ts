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
  ROUTE_STATUSES,
  Route,
  nextRouteStatuses,
} from '@marketplace/entities/route/model';

import { RouteLabel } from '../route-label/route-label';
import { RouteTitlePipe } from '../route-title-pipe';

/** Tick several rounds to take them out as a table or move them on together. */
@Component({
  selector: 'entity-route-bulk',
  imports: [NumberPipe, RouteLabel, RouteTitlePipe, TextPipe],
  templateUrl: './route-bulk.html',
  styleUrl: './route-bulk.scss',
})
export class RouteBulk {
  readonly routes = input.required<readonly Route[]>();
  /** Where one of them is, without the id. */
  readonly link = input<string>();
  /** Whether the page can move them on. */
  readonly editable = input(false, { transform: booleanAttribute });
  readonly moved = output<{
    readonly ids: readonly string[];
    readonly status: Route['status'];
  }>();

  protected readonly chosen = signal<ReadonlySet<string>>(new Set());
  protected readonly csv = signal('');
  /** What every chosen one may become. */
  protected readonly steps = computed(() => {
    const picked = this.routes().filter(({ id }) => this.chosen().has(id));
    return ROUTE_STATUSES.filter(
      ({ value }) =>
        picked.length > 0 &&
        picked.every((one) => nextRouteStatuses(one).includes(value)),
    );
  });

  protected move(status: Route['status']): void {
    this.moved.emit({ ids: [...this.chosen()], status });
    this.none();
  }

  protected tick(id: string): void {
    const next = new Set(this.chosen());
    if (!next.delete(id)) next.add(id);
    this.chosen.set(next);
  }

  protected all(): void {
    this.chosen.set(new Set(this.routes().map(({ id }) => id)));
  }

  protected none(): void {
    this.chosen.set(new Set());
    this.csv.set('');
  }

  protected exportChosen(): void {
    const columns = ['id', 'status', 'distance', 'startsAt', 'name'] as const;
    const cell = (value: unknown) =>
      `"${(typeof value === 'object' ? JSON.stringify(value) : String(value ?? '')).replaceAll('"', '""')}"`;
    const rows = this.routes()
      .filter(({ id }) => this.chosen().has(id))
      .map((one) => columns.map((column) => cell(one[column])).join(','));
    this.csv.set([columns.join(','), ...rows].join('\n'));
  }
}
