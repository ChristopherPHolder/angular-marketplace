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
  INSTALLED_APP_STATUSES,
  InstalledApp,
  nextInstalledAppStatuses,
} from '@marketplace/entities/installed-app/model';

import { InstalledAppLabel } from '../installed-app-label/installed-app-label';
import { InstalledAppTitlePipe } from '../installed-app-title-pipe';

/** Tick several installed apps to take them out as a table or move them on together. */
@Component({
  selector: 'entity-installed-app-bulk',
  imports: [InstalledAppLabel, InstalledAppTitlePipe, NumberPipe, TextPipe],
  templateUrl: './installed-app-bulk.html',
  styleUrl: './installed-app-bulk.scss',
})
export class InstalledAppBulk {
  readonly installedApps = input.required<readonly InstalledApp[]>();
  /** Where one of them is, without the id. */
  readonly link = input<string>();
  /** Whether the page can move them on. */
  readonly editable = input(false, { transform: booleanAttribute });
  readonly moved = output<{
    readonly ids: readonly string[];
    readonly status: InstalledApp['status'];
  }>();

  protected readonly chosen = signal<ReadonlySet<string>>(new Set());
  protected readonly csv = signal('');
  /** What every chosen one may become. */
  protected readonly steps = computed(() => {
    const picked = this.installedApps().filter(({ id }) =>
      this.chosen().has(id),
    );
    return INSTALLED_APP_STATUSES.filter(
      ({ value }) =>
        picked.length > 0 &&
        picked.every((one) => nextInstalledAppStatuses(one).includes(value)),
    );
  });

  protected move(status: InstalledApp['status']): void {
    this.moved.emit({ ids: [...this.chosen()], status });
    this.none();
  }

  protected tick(id: string): void {
    const next = new Set(this.chosen());
    if (!next.delete(id)) next.add(id);
    this.chosen.set(next);
  }

  protected all(): void {
    this.chosen.set(new Set(this.installedApps().map(({ id }) => id)));
  }

  protected none(): void {
    this.chosen.set(new Set());
    this.csv.set('');
  }

  protected exportChosen(): void {
    const columns = [
      'id',
      'status',
      'version',
      'installedAt',
      'requests',
      'lastUsedAt',
    ] as const;
    const cell = (value: unknown) =>
      `"${(typeof value === 'object' ? JSON.stringify(value) : String(value ?? '')).replaceAll('"', '""')}"`;
    const rows = this.installedApps()
      .filter(({ id }) => this.chosen().has(id))
      .map((one) => columns.map((column) => cell(one[column])).join(','));
    this.csv.set([columns.join(','), ...rows].join('\n'));
  }
}
