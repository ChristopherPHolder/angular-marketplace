import { Service } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { provideApiClientFake } from '@marketplace/core/api/testing';
import { bookingTitle } from '@marketplace/entities/booking/model';
import {
  BookingRepositoryFake,
  bookingMother,
} from '@marketplace/entities/booking/testing';
import {
  HomeSeed,
  provideHomeFakes,
} from '@marketplace/field-service/home/testing';
import { VisitsOverviewPage } from '../visits-overview-page/visits-overview-page';

describe(VisitsOverviewPage, () => {
  it('shows the newest', async () => {
    openPage({ bookings: [bookingMother.build({ id: 'demo:3' })] });

    expect(
      (
        await screen.findAllByText(
          bookingTitle(bookingMother.build({ id: 'demo:3' })),
        )
      ).length,
    ).toBeGreaterThan(0);
  });

  it('counts what is in each state', async () => {
    openPage({ bookings: bookingMother.list(3, { status: 'requested' }) });

    await expect
      .poll(() =>
        screen
          .getAllByText('Requested')
          .map((label) => label.closest('ds-stat')?.textContent)
          .join(' '),
      )
      .toContain('3');
  });

  it('says so when there is nothing yet', async () => {
    openPage({ bookings: [] });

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
      (await screen.findAllByText(bookingTitle(bookingMother.list(5)[0])))
        .length,
    ).toBeGreaterThan(0);
  });

  it('leads on to the other pages', async () => {
    openPage();

    expect(
      (
        await screen.findByRole('link', { name: /Service visits/ })
      ).getAttribute('href'),
    ).toBe('/wheels/field-service/home');
  });

  function openPage(seed: HomeSeed = {}, refusal?: number) {
    TestBed.configureTestingModule({
      providers: [
        provideHomeFakes(seed),
        provideApiClientFake(),
        provideRouter([]),
      ],
    });
    const fake = TestBed.inject(BookingRepositoryFake);
    fake.refuse(refusal);
    TestBed.createComponent(VisitsOverviewPage);
    return fake;
  }
});
