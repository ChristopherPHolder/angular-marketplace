import { Service, inject } from '@angular/core';
import { VenueEventRepository } from '@marketplace/entities/venue-event/data-access';
import { PlaceHold, VenueEvent } from '@marketplace/entities/venue-event/model';
import { EventsStore } from '@marketplace/venues/events/data-access';

/** Changes who places are held for. */
@Service()
export class HoldsStore {
  private readonly repository = inject(VenueEventRepository);
  private readonly events = inject(EventsStore);

  /**
   * Always starts from what is held right now. Somebody else may have held or
   * released places since this page was opened.
   */
  async change(
    eventId: string,
    change: (holds: readonly PlaceHold[]) => readonly PlaceHold[],
  ): Promise<VenueEvent> {
    const { holds = [] } = await this.repository.get(eventId);
    return this.events.change(eventId, { holds: change(holds) });
  }
}
