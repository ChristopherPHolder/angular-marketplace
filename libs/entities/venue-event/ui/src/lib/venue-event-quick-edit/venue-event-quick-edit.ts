import {
  Component,
  computed,
  input,
  linkedSignal,
  output,
} from '@angular/core';
import { NumberPipe, TextPipe } from '@marketplace/core/localization/ui';

import {
  VENUE_EVENT_KIND_OPTIONS,
  VenueEvent,
} from '@marketplace/entities/venue-event/model';

/** The few things about one event that change often, without its whole form. */
@Component({
  selector: 'entity-venue-event-quick-edit',
  imports: [NumberPipe, TextPipe],
  templateUrl: './venue-event-quick-edit.html',
  styleUrl: './venue-event-quick-edit.scss',
})
export class VenueEventQuickEdit {
  readonly venueEvent = input.required<VenueEvent>();
  /** Only what was changed. */
  readonly saved = output<Partial<VenueEvent>>();

  private readonly start = computed(() => ({
    title: this.venueEvent().title ?? '',
    subtitle: this.venueEvent().subtitle ?? '',
    kind: this.venueEvent().kind ?? '',
    description: this.venueEvent().description ?? '',
    doorsAt: (this.venueEvent().doorsAt ?? '').slice(0, 10),
    startsAt: (this.venueEvent().startsAt ?? '').slice(0, 10),
    endsAt: (this.venueEvent().endsAt ?? '').slice(0, 10),
    fromAge: this.venueEvent().fromAge ?? null,
  }));
  protected readonly draft = linkedSignal<Record<string, unknown>>(() => ({
    ...this.start(),
  }));
  protected readonly changed = computed(() => {
    const start: Record<string, unknown> = this.start();
    return Object.keys(start).filter((key) => this.draft()[key] !== start[key]);
  });
  protected readonly VENUE_EVENT_KIND_OPTIONS = VENUE_EVENT_KIND_OPTIONS;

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
      title: String(draft['title']),
      subtitle: String(draft['subtitle']),
      kind: draft['kind'] as VenueEvent['kind'],
      description: String(draft['description']),
      doorsAt: String(draft['doorsAt']),
      startsAt: String(draft['startsAt']),
      endsAt: String(draft['endsAt']),
      fromAge: Number(draft['fromAge']),
    };
    const changed = this.changed();
    this.saved.emit(
      Object.fromEntries(
        Object.entries(all).filter(([key]) => changed.includes(key)),
      ),
    );
  }
}
