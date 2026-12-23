import { TestBed } from '@angular/core/testing';
import {
  Router,
  provideRouter,
  withComponentInputBinding,
} from '@angular/router';
import { RouterTestingHarness } from '@angular/router/testing';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { bookingTitle } from '@marketplace/entities/booking/model';
import {
  BookingRepositoryFake,
  bookingMother,
} from '@marketplace/entities/booking/testing';
import {
  WebinarsSeed,
  provideWebinarsFakes,
} from '@marketplace/learning/webinars/testing';
import { WebinarsPage } from '../webinars-page/webinars-page';

describe(WebinarsPage, () => {
  it('shows what there is', async () => {
    const bookings = bookingMother.list(3, {});
    await openPage({ bookings });

    expect(
      await screen.findByRole('heading', { level: 1, name: 'Webinars' }),
    ).toBeInstanceOf(HTMLElement);
    expect(
      (await screen.findAllByText(bookingTitle(bookings[0]))).length,
    ).toBeGreaterThan(0);
  });

  it('says so when nothing fits, and shows everything again', async () => {
    await openPage({ bookings: bookingMother.list(2, {}) }, '?q=xyzzy');

    await userEvent.click(
      await screen.findByRole('button', { name: 'Show everything' }),
    );

    await expect.poll(() => screen.queryByText('Nothing fits')).toBeNull();
    expect(TestBed.inject(Router).url).not.toContain('q=');
  });

  it('can be tried again when it fails', async () => {
    const bookings = bookingMother.list(1, {});
    await openPage({ bookings }, '', 503);
    const again = await screen.findByRole('button', { name: 'Try again' });

    TestBed.inject(BookingRepositoryFake).refuse(undefined);
    await userEvent.click(again);

    expect(
      (await screen.findAllByText(bookingTitle(bookings[0]))).length,
    ).toBeGreaterThan(0);
  });

  it('starts with the filters from the address', async () => {
    const [first, second] = bookingMother.list(2);
    await openPage(
      {
        bookings: [
          { ...first, status: 'requested' },
          { ...second, status: 'confirmed' },
        ],
      },
      '?status=confirmed',
    );

    expect(
      (await screen.findAllByText(bookingTitle(second))).length,
    ).toBeGreaterThan(0);
    expect(screen.queryAllByText(bookingTitle(first))).toEqual([]);
  });

  async function openPage(seed: WebinarsSeed, query = '', refusal?: number) {
    TestBed.configureTestingModule({
      providers: [
        provideWebinarsFakes(seed),
        provideRouter(
          [{ path: 'page', component: WebinarsPage }],
          withComponentInputBinding(),
        ),
      ],
    });
    TestBed.inject(BookingRepositoryFake).refuse(refusal);
    await RouterTestingHarness.create(`/page${query}`);
  }
});
