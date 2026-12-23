import { TestBed } from '@angular/core/testing';
import {
  Router,
  provideRouter,
  withComponentInputBinding,
} from '@angular/router';
import { RouterTestingHarness } from '@angular/router/testing';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { provideApiClientFake } from '@marketplace/core/api/testing';
import { venueEventTitle } from '@marketplace/entities/venue-event/model';
import {
  VenueEventRepositoryFake,
  venueEventMother,
} from '@marketplace/entities/venue-event/testing';
import {
  GuestListsSeed,
  provideGuestListsFakes,
} from '@marketplace/venues/guest-lists/testing';
import { GuestListPage } from '../guest-list-page/guest-list-page';

describe(GuestListPage, () => {
  it('shows what there is', async () => {
    const venueEvents = venueEventMother.list(3, {});
    await openPage({ venueEvents });

    expect(
      await screen.findByRole('heading', { level: 1, name: 'Guest list' }),
    ).toBeInstanceOf(HTMLElement);
    expect(
      (await screen.findAllByText(venueEventTitle(venueEvents[0]))).length,
    ).toBeGreaterThan(0);
  });

  it('finds by words, and keeps them in the address', async () => {
    await openPage({
      venueEvents: [
        venueEventMother.build({ id: 'demo:1', title: 'Lantern' }),
        venueEventMother.build({ id: 'demo:2', title: 'Compass' }),
      ],
    });
    await screen.findAllByText('Compass');

    await userEvent.type(screen.getByRole('searchbox'), 'lantern{Enter}');

    await expect.poll(() => screen.queryAllByText('Compass')).toEqual([]);
    expect((await screen.findAllByText('Lantern')).length).toBeGreaterThan(0);
    expect(TestBed.inject(Router).url).toContain('q=lantern');
  });

  it('says so when nothing fits, and shows everything again', async () => {
    await openPage({ venueEvents: venueEventMother.list(2, {}) }, '?q=xyzzy');

    await userEvent.click(
      await screen.findByRole('button', { name: 'Show everything' }),
    );

    await expect.poll(() => screen.queryByText('Nothing fits')).toBeNull();
    expect(TestBed.inject(Router).url).not.toContain('q=');
  });

  it('can be tried again when it fails', async () => {
    const venueEvents = venueEventMother.list(1, {});
    await openPage({ venueEvents }, '', 503);
    const again = await screen.findByRole('button', { name: 'Try again' });

    TestBed.inject(VenueEventRepositoryFake).refuse(undefined);
    await userEvent.click(again);

    expect(
      (await screen.findAllByText(venueEventTitle(venueEvents[0]))).length,
    ).toBeGreaterThan(0);
  });

  it('removes what was chosen, after asking', async () => {
    await openPage({ venueEvents: venueEventMother.list(2, {}) });

    await userEvent.click((await screen.findAllByRole('checkbox'))[1]);
    await userEvent.click(
      await screen.findByRole('button', { name: 'Remove' }),
    );
    await userEvent.click(
      await screen.findByRole('button', { name: 'Really remove them' }),
    );

    await expect
      .poll(
        () => TestBed.inject(VenueEventRepositoryFake).getVenueEvents().length,
      )
      .toBe(1);
  });

  it('starts with the filters from the address', async () => {
    const [first, second] = venueEventMother.list(2);
    await openPage(
      {
        venueEvents: [
          { ...first, status: 'draft' },
          { ...second, status: 'announced' },
        ],
      },
      '?status=announced',
    );

    expect(
      (await screen.findAllByText(venueEventTitle(second))).length,
    ).toBeGreaterThan(0);
    expect(screen.queryAllByText(venueEventTitle(first))).toEqual([]);
  });

  async function openPage(seed: GuestListsSeed, query = '', refusal?: number) {
    TestBed.configureTestingModule({
      providers: [
        provideGuestListsFakes(seed),
        provideApiClientFake(),
        provideRouter(
          [{ path: 'page', component: GuestListPage }],
          withComponentInputBinding(),
        ),
      ],
    });
    TestBed.inject(VenueEventRepositoryFake).refuse(refusal);
    await RouterTestingHarness.create(`/page${query}`);
  }
});
