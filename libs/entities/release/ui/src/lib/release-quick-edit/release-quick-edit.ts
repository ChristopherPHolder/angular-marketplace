import {
  Component,
  computed,
  input,
  linkedSignal,
  output,
} from '@angular/core';
import { NumberPipe, TextPipe } from '@marketplace/core/localization/ui';

import {
  RELEASE_KIND_OPTIONS,
  Release,
} from '@marketplace/entities/release/model';

/** The few things about one release that change often, without its whole form. */
@Component({
  selector: 'entity-release-quick-edit',
  imports: [NumberPipe, TextPipe],
  templateUrl: './release-quick-edit.html',
  styleUrl: './release-quick-edit.scss',
})
export class ReleaseQuickEdit {
  readonly release = input.required<Release>();
  /** Only what was changed. */
  readonly saved = output<Partial<Release>>();

  private readonly start = computed(() => ({
    name: this.release().name ?? '',
    kind: this.release().kind ?? '',
    notes: this.release().notes ?? '',
    plannedAt: (this.release().plannedAt ?? '').slice(0, 10),
    changes: this.release().changes ?? null,
    rolledOut: this.release().rolledOut ?? null,
  }));
  protected readonly draft = linkedSignal<Record<string, unknown>>(() => ({
    ...this.start(),
  }));
  protected readonly changed = computed(() => {
    const start: Record<string, unknown> = this.start();
    return Object.keys(start).filter((key) => this.draft()[key] !== start[key]);
  });
  protected readonly RELEASE_KIND_OPTIONS = RELEASE_KIND_OPTIONS;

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
      name: String(draft['name']),
      kind: draft['kind'] as Release['kind'],
      notes: String(draft['notes']),
      plannedAt: String(draft['plannedAt']),
      changes: Number(draft['changes']),
      rolledOut: Number(draft['rolledOut']),
    };
    const changed = this.changed();
    this.saved.emit(
      Object.fromEntries(
        Object.entries(all).filter(([key]) => changed.includes(key)),
      ),
    );
  }
}
