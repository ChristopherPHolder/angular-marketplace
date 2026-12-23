import {
  Component,
  computed,
  input,
  linkedSignal,
  output,
} from '@angular/core';
import { NumberPipe, TextPipe } from '@marketplace/core/localization/ui';

import {
  PARTNER_KIND_OPTIONS,
  PARTNER_LEVEL_OPTIONS,
  Partner,
} from '@marketplace/entities/partner/model';

/** The few things about one partner that change often, without its whole form. */
@Component({
  selector: 'entity-partner-quick-edit',
  imports: [NumberPipe, TextPipe],
  templateUrl: './partner-quick-edit.html',
  styleUrl: './partner-quick-edit.scss',
})
export class PartnerQuickEdit {
  readonly partner = input.required<Partner>();
  /** Only what was changed. */
  readonly saved = output<Partial<Partner>>();

  private readonly start = computed(() => ({
    name: this.partner().name ?? '',
    kind: this.partner().kind ?? '',
    level: this.partner().level ?? '',
    email: this.partner().email ?? '',
    website: this.partner().website ?? '',
    city: this.partner().city ?? '',
    country: this.partner().country ?? '',
    about: this.partner().about ?? '',
  }));
  protected readonly draft = linkedSignal<Record<string, unknown>>(() => ({
    ...this.start(),
  }));
  protected readonly changed = computed(() => {
    const start: Record<string, unknown> = this.start();
    return Object.keys(start).filter((key) => this.draft()[key] !== start[key]);
  });
  protected readonly PARTNER_KIND_OPTIONS = PARTNER_KIND_OPTIONS;
  protected readonly PARTNER_LEVEL_OPTIONS = PARTNER_LEVEL_OPTIONS;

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
      kind: draft['kind'] as Partner['kind'],
      level: draft['level'] as Partner['level'],
      email: String(draft['email']),
      website: String(draft['website']),
      city: String(draft['city']),
      country: String(draft['country']),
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
