import {
  Component,
  computed,
  input,
  linkedSignal,
  output,
} from '@angular/core';
import { NumberPipe, TextPipe } from '@marketplace/core/localization/ui';

import { Role } from '@marketplace/entities/role/model';

/** The few things about one role that change often, without its whole form. */
@Component({
  selector: 'entity-role-quick-edit',
  imports: [NumberPipe, TextPipe],
  templateUrl: './role-quick-edit.html',
  styleUrl: './role-quick-edit.scss',
})
export class RoleQuickEdit {
  readonly role = input.required<Role>();
  /** Only what was changed. */
  readonly saved = output<Partial<Role>>();

  private readonly start = computed(() => ({
    name: this.role().name ?? '',
    description: this.role().description ?? '',
    sensitive: this.role().sensitive ?? false,
  }));
  protected readonly draft = linkedSignal<Record<string, unknown>>(() => ({
    ...this.start(),
  }));
  protected readonly changed = computed(() => {
    const start: Record<string, unknown> = this.start();
    return Object.keys(start).filter((key) => this.draft()[key] !== start[key]);
  });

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
      description: String(draft['description']),
      sensitive: Boolean(draft['sensitive']),
    };
    const changed = this.changed();
    this.saved.emit(
      Object.fromEntries(
        Object.entries(all).filter(([key]) => changed.includes(key)),
      ),
    );
  }
}
