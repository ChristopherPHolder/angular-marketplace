import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { RouterTestingHarness } from '@angular/router/testing';
import { screen, within } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { ApiClientFake } from '@marketplace/core/api/testing';
import { BookingRepositoryFake } from '@marketplace/entities/booking/testing';
import { listingMother } from '@marketplace/entities/listing/testing';
import {
  INSPECTIONS_API,
  PAST_INSPECTION,
  provideInspectionFakes,
} from '@marketplace/services/inspections/testing';
import { InspectionPage } from './inspection-page';

describe(InspectionPage, () => {
  it('works out what to offer from what was found', async () => {
    await openInspection('2026-03-09');

    const offer = await screen.findByRole('region', {
      name: 'What to do with it',
    });

    // 9,000 − 160 for the brakes − half of 200 for the tyres.
    expect(offer.textContent).toContain('€8,740');
    expect(
      within(offer)
        .getByRole('link', { name: 'Make an offer' })
        .getAttribute('href'),
    ).toBe('/wheels/purchase/offers?listingId=demo:7');
  });

  it('shows in the list what somebody pressed in the drawing', async () => {
    await openInspection('2026-03-09');

    const drawing = await screen.findByRole('group', { name: 'Where it is' });
    await userEvent.click(
      within(drawing).getByRole('button', { name: '1 Worn brake pads' }),
    );

    await expect
      .poll(() =>
        screen
          .getAllByRole('button', { pressed: true })
          .map(({ textContent }) => textContent?.trim().replace(/\s+/g, ' ')),
      )
      .toEqual(['1', '1 Worn brake pads']);
  });

  it('says that the report isn’t there yet', async () => {
    const { api } = await openInspection('2026-03-09', (fake) =>
      fake.fail('GET', `${INSPECTIONS_API}/inspections/demo:5/report`, 404),
    );

    expect(
      await screen.findByText(/The report comes within a day/),
    ).toBeInstanceOf(HTMLElement);
    expect(api.writes).toEqual([]);
  });

  it('can be cancelled until the day before', async () => {
    await openInspection('2026-03-02');

    await userEvent.click(
      await screen.findByRole('button', { name: 'Cancel this visit' }),
    );

    expect(
      await screen.findByText(/This visit doesn’t take place/),
    ).toBeInstanceOf(HTMLElement);
    expect(TestBed.inject(BookingRepositoryFake).getBookings()).toMatchObject([
      { status: 'cancelled' },
    ]);
  });

  it('can’t be cancelled on the same day', async () => {
    await openInspection('2026-03-05T06:00:00Z');

    expect(await screen.findByText(/It is too close to cancel/)).toBeInstanceOf(
      HTMLElement,
    );
    expect(
      screen.queryByRole('button', { name: 'Cancel this visit' }),
    ).toBeNull();
  });

  async function openInspection(
    now: string,
    change: (api: ApiClientFake) => void = () => undefined,
  ) {
    vi.useFakeTimers({ toFake: ['Date'], now: Date.parse(now) });
    onTestFinished(() => void vi.useRealTimers());
    TestBed.configureTestingModule({
      providers: [
        provideInspectionFakes({
          appointments: [PAST_INSPECTION],
          listings: [
            listingMother.build({
              id: 'demo:7',
              status: 'live',
              price: { amount: 9000, currency: 'EUR' },
            }),
          ],
          modules: ['purchase/offers'],
        }),
        provideRouter([
          { path: 'inspection/:id', component: InspectionPage },
          { path: '**', children: [] },
        ]),
      ],
    });
    const api = TestBed.inject(ApiClientFake);
    change(api);
    const harness = await RouterTestingHarness.create();
    await harness.navigateByUrl('/inspection/demo:5');
    return { api };
  }
});
