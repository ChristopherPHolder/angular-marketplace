import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { venueEventTitle } from '@marketplace/entities/venue-event/model';
import {
  VenueEventRepositoryFake,
  venueEventMother,
} from '@marketplace/entities/venue-event/testing';
import { HomeSeed, provideHomeFakes } from '@marketplace/venues/home/testing';
import { EventsTodayPage } from '../events-today-page/events-today-page';

describe(EventsTodayPage, () => {
  it('shows the newest', async () => {
    openPage({ venueEvents: [venueEventMother.build({ id: 'demo:3' })] });

    expect(
      (
        await screen.findAllByText(
          venueEventTitle(venueEventMother.build({ id: 'demo:3' })),
        )
      ).length,
    ).toBeGreaterThan(0);
  });

  it('counts what is in each state', async () => {
    openPage({ venueEvents: venueEventMother.list(3, { status: 'draft' }) });

    await expect
      .poll(() =>
        screen
          .getAllByText('Draft')
          .map((label) => label.closest('ds-stat')?.textContent)
          .join(' '),
      )
      .toContain('3');
  });

  it('says so when there is nothing yet', async () => {
    openPage({ venueEvents: [] });

    expect(await screen.findByText('Nothing here yet')).toBeInstanceOf(
      HTMLElement,
    );
  });

  it('can be tried again when it fails', async () => {
    const fake = openPage({}, 503);
    const again = await screen.findByRole('button', { name: 'Try again' });

    fake.refuse(undefined);
    await userEvent.click(again);

    expect(
      (await screen.findAllByText(venueEventTitle(venueEventMother.list(5)[0])))
        .length,
    ).toBeGreaterThan(0);
  });

  function openPage(seed: HomeSeed = {}, refusal?: number) {
    TestBed.configureTestingModule({
      providers: [provideHomeFakes(seed), provideRouter([])],
    });
    const fake = TestBed.inject(VenueEventRepositoryFake);
    fake.refuse(refusal);
    TestBed.createComponent(EventsTodayPage);
    return fake;
  }
});
