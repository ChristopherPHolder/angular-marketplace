import {
  EnvironmentProviders,
  inject,
  makeEnvironmentProviders,
  provideEnvironmentInitializer,
} from '@angular/core';
import { ApiClientFake } from '@marketplace/core/api/testing';
import { bookingMother } from '@marketplace/entities/booking/testing';
import { InspectionReport } from '@marketplace/services/inspections/util';
import {
  CUSTOMER,
  OverviewSeed,
  provideOverviewFakes,
} from '@marketplace/services/overview/testing';

export const INSPECTIONS_API = 'markets/wheels/areas/services';

/** On March 5, from ten to half past eleven. */
export const PAST_INSPECTION = bookingMother.build({
  id: 'demo:5',
  kind: 'appointment',
  status: 'confirmed',
  guestId: CUSTOMER,
  listingId: 'demo:7',
  listingName: 'Comet 3',
  place: 'Tarnwick',
  note: 'The full check',
  startsAt: '2026-03-05T10:00:00.000Z',
  endsAt: '2026-03-05T11:30:00.000Z',
  total: { amount: 189, currency: 'EUR' },
});

export const REPORT: InspectionReport = {
  inspector: 'Tarnwick Institute',
  inspectedAt: '2026-03-05T11:30:00.000Z',
  outline: 'vehicle',
  summary: 'It is worth its price once somebody repairs what comes first.',
  parts: [
    { label: 'Engine', grade: 5 },
    { label: 'Brakes', grade: 2 },
  ],
  findings: [
    {
      id: '1',
      title: 'Tyres with little profile',
      text: 'Enough for the summer, not for the winter.',
      urgency: 'soon',
      at: { x: 24, y: 76 },
      cost: 200,
    },
    {
      id: '2',
      title: 'Worn brake pads',
      text: 'They still brake, but only for a few weeks.',
      urgency: 'now',
      at: { x: 76, y: 74 },
      cost: 160,
    },
  ],
};

/**
 * Somebody signed in who had one thing looked at. On March 10 an inspector is
 * busy from nine to ten.
 */
export function provideInspectionFakes(
  seed: OverviewSeed = {},
): EnvironmentProviders {
  return makeEnvironmentProviders([
    provideOverviewFakes({ appointments: [PAST_INSPECTION], ...seed }),
    provideEnvironmentInitializer(() => {
      inject(ApiClientFake)
        .onGet(`${INSPECTIONS_API}/visits`, [
          {
            startsAt: '2026-03-10T09:00:00.000Z',
            endsAt: '2026-03-10T10:00:00.000Z',
          },
        ])
        .onGet(`${INSPECTIONS_API}/inspections/demo:5/report`, REPORT)
        .onPost(
          `${INSPECTIONS_API}/inspections`,
          bookingMother.build({ id: 'demo:new' }),
        );
    }),
  ]);
}
