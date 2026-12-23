import {
  Component,
  computed,
  input,
  linkedSignal,
  output,
} from '@angular/core';
import { NumberPipe, TextPipe } from '@marketplace/core/localization/ui';

import {
  SYNC_RUN_DIRECTION_OPTIONS,
  SyncRun,
} from '@marketplace/entities/sync-run/model';

/** The few things about one sync run that change often, without its whole form. */
@Component({
  selector: 'entity-sync-run-quick-edit',
  imports: [NumberPipe, TextPipe],
  templateUrl: './sync-run-quick-edit.html',
  styleUrl: './sync-run-quick-edit.scss',
})
export class SyncRunQuickEdit {
  readonly syncRun = input.required<SyncRun>();
  /** Only what was changed. */
  readonly saved = output<Partial<SyncRun>>();

  private readonly start = computed(() => ({
    connectionName: this.syncRun().connectionName ?? '',
    job: this.syncRun().job ?? '',
    direction: this.syncRun().direction ?? '',
    startedAt: (this.syncRun().startedAt ?? '').slice(0, 10),
    finishedAt: (this.syncRun().finishedAt ?? '').slice(0, 10),
    read: this.syncRun().read ?? null,
    changed: this.syncRun().changed ?? null,
    failed: this.syncRun().failed ?? null,
  }));
  protected readonly draft = linkedSignal<Record<string, unknown>>(() => ({
    ...this.start(),
  }));
  protected readonly changed = computed(() => {
    const start: Record<string, unknown> = this.start();
    return Object.keys(start).filter((key) => this.draft()[key] !== start[key]);
  });
  protected readonly SYNC_RUN_DIRECTION_OPTIONS = SYNC_RUN_DIRECTION_OPTIONS;

  protected set(field: string, value: unknown): void {
    this.draft.update((draft) => ({ ...draft, [field]: value }));
  }

  protected reset(): void {
    this.draft.set({ ...this.start() });
  }

  protected save(event: Event): void {
    event.preventDefault();
    const draft = this.draft();
    const all = {
      connectionName: String(draft['connectionName']),
      job: String(draft['job']),
      direction: draft['direction'] as SyncRun['direction'],
      startedAt: String(draft['startedAt']),
      finishedAt: String(draft['finishedAt']),
      read: Number(draft['read']),
      changed: Number(draft['changed']),
      failed: Number(draft['failed']),
    };
    const changed = this.changed();
    this.saved.emit(
      Object.fromEntries(
        Object.entries(all).filter(([key]) => changed.includes(key)),
      ),
    );
  }
}
