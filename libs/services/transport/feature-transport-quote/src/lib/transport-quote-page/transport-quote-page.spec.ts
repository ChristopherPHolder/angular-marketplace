import { TestBed } from '@angular/core/testing';
import { Router, provideRouter } from '@angular/router';
import { RouterTestingHarness } from '@angular/router/testing';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { ApiClientFake } from '@marketplace/core/api/testing';
import { listingMother } from '@marketplace/entities/listing/testing';
import { provideTransportFakes } from '@marketplace/services/transport/testing';
import { TransportQuotePage } from './transport-quote-page';

const BOTH_ENDS = 'from=Tarnwick@40,-30&to=Mill%20Lane%204@41,-30';

describe(TransportQuotePage, () => {
  it('shows three prices once somebody said where it goes', async () => {
    await openPage('?from=Tarnwick@40,-30&kilograms=400&rolls=1');
    expect(screen.queryByText('How soon?')).toBeNull();

    await userEvent.type(
      await screen.findByRole('combobox', { name: 'To where?' }),
      'Mill',
    );
    await userEvent.keyboard('[Enter]');

    // 60 + 145 km × 1.10 is 219.50, and a fifth less on a tour.
    expect(
      await screen.findByRole('radio', { name: /On the next tour.*€176/ }),
    ).toBeInstanceOf(HTMLElement);
    expect(
      screen.getByRole('radio', { name: /On your day.*€220/ }),
    ).toBeInstanceOf(HTMLElement);
  });

  it('starts where the listing is, and with what it weighs', async () => {
    const { api, router } = await openPage('?listing=demo:7&to=Quay@41,-30');

    await userEvent.click(
      await screen.findByRole('button', { name: 'Ask for this transport' }),
    );

    await expect
      .poll(() => router.url)
      .toBe('/wheels/services/overview/service-offer/demo:new');
    expect(api.writes).toMatchObject([
      {
        body: {
          listingId: 'demo:7',
          choice: {
            from: 'Tarnwick@40.0000,-30.0000',
            to: 'Quay@41.0000,-30.0000',
            kilograms: 1400,
            canRoll: true,
            service: 'tour',
          },
        },
      },
    ]);
  });

  it('lets somebody choose the day', async () => {
    await openPage(`?${BOTH_ENDS}&service=day&day=2026-03-20`);

    expect(await screen.findByLabelText('Day')).toHaveProperty(
      'value',
      '2026-03-20',
    );
    expect(screen.getByText(/It is there on/).textContent).toContain(
      'Mar 20, 2026',
    );
  });

  async function openPage(query: string) {
    vi.useFakeTimers({ toFake: ['Date'], now: Date.parse('2026-03-09') });
    onTestFinished(() => void vi.useRealTimers());
    TestBed.configureTestingModule({
      providers: [
        provideTransportFakes({
          listings: [
            listingMother.build({
              id: 'demo:7',
              title: 'Comet 3',
              attributes: { mileage: 42_000 },
              location: {
                city: 'Tarnwick',
                country: 'NL',
                coordinates: { latitude: 40, longitude: -30 },
              },
            }),
          ],
        }),
        provideRouter([
          { path: 'transport', component: TransportQuotePage },
          { path: '**', children: [] },
        ]),
      ],
    });
    const harness = await RouterTestingHarness.create();
    await harness.navigateByUrl(`/transport${query}`);
    return {
      api: TestBed.inject(ApiClientFake),
      router: TestBed.inject(Router),
    };
  }
});
