import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { RouterTestingHarness } from '@angular/router/testing';
import { screen } from '@testing-library/dom';
import { VenueEvent } from '@marketplace/entities/venue-event/model';
import { venueEventMother } from '@marketplace/entities/venue-event/testing';
import { venueMother } from '@marketplace/entities/venue/testing';
import { EMPTY_HALL } from '@marketplace/toolkit/hall-plan';
import { provideVenuesFakes } from '@marketplace/venues/halls/testing';
import { PLAN_TEMPLATES } from '@marketplace/venues/halls/util';
import { PricePlansPage } from './price-plans-page';

const BANQUET =
  PLAN_TEMPLATES.find(({ id }) => id === 'banquet')?.plan ?? EMPTY_HALL;

describe(PricePlansPage, () => {
  it('shows from what to what an event costs, and what it brings', async () => {
    await openPage({
      zones: [createZone('front', 60, ['T1']), createZone('back', 40, ['T2'])],
    });

    await screen.findByText('€40 to €60');
    await screen.findByText('€800');
    await screen.findByText('Places without a price: 144');
  });

  it('points out an event without prices', async () => {
    await openPage({ zones: [] });

    await screen.findByText('No prices yet');
  });

  function createZone(id: string, amount: number, places: readonly string[]) {
    return {
      id,
      name: id,
      color: '1',
      price: { amount, currency: 'EUR' },
      places,
    };
  }

  async function openPage(changes: Partial<VenueEvent>): Promise<void> {
    TestBed.configureTestingModule({
      providers: [
        provideVenuesFakes({
          venues: [
            venueMother.build({ id: 'demo:1', status: 'open', plan: BANQUET }),
          ],
          events: [
            venueEventMother.build({
              venueId: 'demo:1',
              status: 'announced',
              ...changes,
            }),
          ],
        }),
        provideRouter([{ path: '**', component: PricePlansPage }]),
      ],
    });
    await RouterTestingHarness.create('/');
  }
});
