import { TestBed } from '@angular/core/testing';
import { Router, provideRouter } from '@angular/router';
import { screen, within } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { venueEventMother } from '@marketplace/entities/venue-event/testing';
import {
  VenueRepositoryFake,
  venueMother,
} from '@marketplace/entities/venue/testing';
import {
  VenuesSeed,
  provideVenuesFakes,
} from '@marketplace/venues/halls/testing';
import { HallsPage } from './halls-page';

const LARGE = venueMother.build({
  id: 'demo:1',
  name: 'Tidewater Hall',
  capacity: 900,
});
const SMALL = venueMother.build({
  id: 'demo:2',
  name: 'Kiln Stage',
  capacity: 90,
});

describe(HallsPage, () => {
  it('says what is on next in each hall', async () => {
    openPage({
      venues: [LARGE, SMALL],
      events: [
        venueEventMother.build({
          id: 'demo:7',
          venueId: 'demo:1',
          title: 'Later Tonight',
          status: 'on-sale',
          startsAt: '2031-02-02T19:00:00Z',
        }),
        venueEventMother.build({
          id: 'demo:8',
          venueId: 'demo:1',
          title: 'First Things First',
          status: 'on-sale',
          startsAt: '2031-02-01T19:00:00Z',
        }),
      ],
    });

    await expect
      .poll(() => entry('Tidewater Hall')?.textContent)
      .toContain('First Things First');
    expect(entry('Kiln Stage')?.textContent).toContain('Nothing planned');
  });

  it('finds halls that are large enough', async () => {
    openPage({ venues: [LARGE, SMALL] });
    await screen.findByRole('link', { name: 'Kiln Stage' });

    await userEvent.selectOptions(
      screen.getByRole('combobox', { name: 'Room for' }),
      'Room for 300 or more',
    );

    await expect
      .poll(() => screen.queryByRole('link', { name: 'Kiln Stage' }))
      .toBeNull();
    await screen.findByRole('link', { name: 'Tidewater Hall' });
  });

  it('goes on with the plan of a new hall', async () => {
    openPage({ venues: [] });
    await userEvent.click(
      await screen.findByRole('button', { name: 'New hall' }),
    );

    await userEvent.type(await screen.findByLabelText(/^Name/), 'Loft');
    await userEvent.type(screen.getByLabelText(/^City/), 'Harbourview');
    await userEvent.click(
      screen.getByRole('button', { name: 'Go on with the plan' }),
    );

    await expect
      .poll(() => TestBed.inject(VenueRepositoryFake).getVenues())
      .toMatchObject([{ name: 'Loft', city: 'Harbourview', status: 'draft' }]);
    await expect
      .poll(() => TestBed.inject(Router).url)
      .toContain('/venues/halls/seating-plan-editor/');
  });

  it('has no button for people who only look', async () => {
    openPage({ venues: [SMALL], permissions: ['venues.halls.view'] });

    await screen.findByRole('link', { name: 'Kiln Stage' });
    expect(screen.queryByRole('button', { name: 'New hall' })).toBeNull();
  });

  it('can be tried again', async () => {
    openPage({ venues: [SMALL] }, 503);
    const again = await screen.findByRole('button', { name: 'Try again' });

    TestBed.inject(VenueRepositoryFake).refuse(undefined);
    await userEvent.click(again);

    await screen.findByRole('link', { name: 'Kiln Stage' });
  });

  function entry(name: string) {
    return screen
      .queryAllByRole('listitem')
      .find((item) => within(item).queryByRole('link', { name }));
  }

  function openPage(seed: VenuesSeed, refusal?: number): void {
    TestBed.configureTestingModule({
      providers: [
        provideVenuesFakes(seed),
        provideRouter([{ path: '**', children: [] }]),
      ],
    });
    TestBed.inject(VenueRepositoryFake).refuse(refusal);
    TestBed.createComponent(HallsPage);
  }
});
