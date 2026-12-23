import { Component, computed, input, signal } from '@angular/core';
import {
  DatePipe,
  NumberPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';

import {
  SYNC_RUN_DIRECTION_OPTIONS,
  SyncRun,
} from '@marketplace/entities/sync-run/model';
import { MarketLink } from '@marketplace/core/navigation/ui';

import { SyncRunTitlePipe } from '../sync-run-title-pipe';

/** Up to four sync runs next to each other, with what differs and what is highest. */
@Component({
  selector: 'entity-sync-run-comparison',
  imports: [DatePipe, MarketLink, NumberPipe, SyncRunTitlePipe, TextPipe],
  templateUrl: './sync-run-comparison.html',
  styleUrl: './sync-run-comparison.scss',
})
export class SyncRunComparison {
  readonly syncRuns = input.required<readonly SyncRun[]>();
  /** Where one of them is, without the id. */
  readonly link = input<string>();

  private readonly choice = signal<readonly string[] | undefined>(undefined);
  protected readonly picked = computed(
    () =>
      this.choice() ??
      this.syncRuns()
        .slice(0, 2)
        .map(({ id }) => id),
  );
  protected readonly compared = computed(() =>
    this.syncRuns().filter(({ id }) => this.picked().includes(id)),
  );
  protected readonly onlyDifferent = signal(false);
  protected readonly highest = computed(() => ({
    read: [...this.compared()].sort((a, b) => (b.read ?? 0) - (a.read ?? 0))[0]
      ?.id,
    changed: [...this.compared()].sort(
      (a, b) => (b.changed ?? 0) - (a.changed ?? 0),
    )[0]?.id,
    failed: [...this.compared()].sort(
      (a, b) => (b.failed ?? 0) - (a.failed ?? 0),
    )[0]?.id,
  }));

  protected pick(id: string): void {
    const picked = this.picked();
    this.choice.set(
      picked.includes(id)
        ? picked.filter((one) => one !== id)
        : [...picked, id],
    );
  }

  protected differs(field: keyof SyncRun): boolean {
    return (
      new Set(this.compared().map((one) => JSON.stringify(one[field]))).size > 1
    );
  }
  protected words(
    options: readonly { value: string; label: string }[],
    value: string | undefined,
  ): string {
    return options.find((one) => one.value === value)?.label ?? '';
  }
  protected readonly SYNC_RUN_DIRECTION_OPTIONS = SYNC_RUN_DIRECTION_OPTIONS;
}
