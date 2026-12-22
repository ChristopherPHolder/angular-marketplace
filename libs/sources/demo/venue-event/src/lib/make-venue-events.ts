import type { VenueEvent } from '@marketplace/entities/venue-event/model';
import type { DemoStart } from '@marketplace/sources/demo/connection';
import { draw } from '@marketplace/sources/made-up/world';

/** What is kept. The rest follows from the hall and from what was sold. */
export type VenueEventRecord = Omit<
  VenueEvent,
  | 'venueName'
  | 'managerName'
  | 'unavailable'
  | 'left'
  | 'capacity'
  | 'sold'
  | 'inside'
  | 'revenue'
>;

const MOTIFS = {
  concert: 'instrument',
  theatre: 'person',
  conference: 'screen',
  fair: 'landscape',
  sport: 'shirt',
  party: 'record',
} as const;

/** Events on the first day, the same ones every time the server starts. */
export function makeVenueEvents(demo: DemoStart): readonly VenueEventRecord[] {
  return demo.world.venues.events.map((event, index) => ({
    ...event,
    // Noor looks after most of them.
    managerId: index % 4 === 3 ? undefined : 'demo:3',
    picture: draw({
      motif: MOTIFS[event.kind],
      hue: (index * 47 + 200) % 360,
      view: index,
      alt: event.title,
    }),
    description: `${event.subtitle}. The doors open an hour before.`,
    zones: event.zones.map((zone) => ({
      ...zone,
      reduced:
        event.kind === 'party'
          ? undefined
          : demo.money(Math.round(zone.price.amount * 0.7)),
    })),
  }));
}
