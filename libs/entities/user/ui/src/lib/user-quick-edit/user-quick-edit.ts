import {
  Component,
  computed,
  input,
  linkedSignal,
  output,
} from '@angular/core';
import { NumberPipe, TextPipe } from '@marketplace/core/localization/ui';

import { USER_ROLE_OPTIONS, User } from '@marketplace/entities/user/model';

/** The few things about one person that change often, without its whole form. */
@Component({
  selector: 'entity-user-quick-edit',
  imports: [NumberPipe, TextPipe],
  templateUrl: './user-quick-edit.html',
  styleUrl: './user-quick-edit.scss',
})
export class UserQuickEdit {
  readonly user = input.required<User>();
  /** Only what was changed. */
  readonly saved = output<Partial<User>>();

  private readonly start = computed(() => ({
    name: this.user().name ?? '',
    email: this.user().email ?? '',
    phone: this.user().phone ?? '',
    role: this.user().role ?? '',
    city: this.user().city ?? '',
    language: this.user().language ?? '',
    about: this.user().about ?? '',
  }));
  protected readonly draft = linkedSignal<Record<string, unknown>>(() => ({
    ...this.start(),
  }));
  protected readonly changed = computed(() => {
    const start: Record<string, unknown> = this.start();
    return Object.keys(start).filter((key) => this.draft()[key] !== start[key]);
  });
  protected readonly USER_ROLE_OPTIONS = USER_ROLE_OPTIONS;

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
      email: String(draft['email']),
      phone: String(draft['phone']),
      role: draft['role'] as User['role'],
      city: String(draft['city']),
      language: String(draft['language']),
      about: String(draft['about']),
    };
    const changed = this.changed();
    this.saved.emit(
      Object.fromEntries(
        Object.entries(all).filter(([key]) => changed.includes(key)),
      ),
    );
  }
}
