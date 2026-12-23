import {
  Component,
  computed,
  input,
  linkedSignal,
  output,
} from '@angular/core';
import { NumberPipe, TextPipe } from '@marketplace/core/localization/ui';

import { VENUE_KIND_OPTIONS, Venue } from '@marketplace/entities/venue/model';

/** The few things about one hall that change often, without its whole form. */
@Component({
  selector: 'entity-venue-quick-edit',
  imports: [NumberPipe, TextPipe],
  templateUrl: './venue-quick-edit.html',
  styleUrl: './venue-quick-edit.scss',
})
export class VenueQuickEdit {
  readonly venue = input.required<Venue>();
  /** Only what was changed. */
  readonly saved = output<Partial<Venue>>();

  private readonly start = computed(() => ({
    name: this.venue().name ?? '',
    kind: this.venue().kind ?? '',
    city: this.venue().city ?? '',
    description: this.venue().description ?? '',
  }));
  protected readonly draft = linkedSignal<Record<string, unknown>>(() => ({
    ...this.start(),
  }));
  protected readonly changed = computed(() => {
    const start: Record<string, unknown> = this.start();
    return Object.keys(start).filter((key) => this.draft()[key] !== start[key]);
  });
  protected readonly VENUE_KIND_OPTIONS = VENUE_KIND_OPTIONS;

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
      kind: draft['kind'] as Venue['kind'],
      city: String(draft['city']),
      description: String(draft['description']),
    };
    const changed = this.changed();
    this.saved.emit(
      Object.fromEntries(
        Object.entries(all).filter(([key]) => changed.includes(key)),
      ),
    );
  }
}
