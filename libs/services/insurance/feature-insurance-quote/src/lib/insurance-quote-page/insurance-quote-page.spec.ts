import { TestBed } from '@angular/core/testing';
import { Router, provideRouter } from '@angular/router';
import { RouterTestingHarness } from '@angular/router/testing';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { ApiClientFake } from '@marketplace/core/api/testing';
import { listingMother } from '@marketplace/entities/listing/testing';
import { provideInsuranceFakes } from '@marketplace/services/insurance/testing';
import { InsuranceQuotePage } from './insurance-quote-page';

describe(InsuranceQuotePage, () => {
  it('shows every cover with what it costs', async () => {
    await openPage('?worth=1000&excess=0');

    // 1,000 × 9 % is 90 a year for the one in the middle.
    expect(
      await screen.findByRole('radio', { name: /Comfort.*€7\.50/ }),
    ).toBeInstanceOf(HTMLElement);
    expect(
      screen.getByRole('radio', { name: /Basics.*€3\.75/ }),
    ).toBeInstanceOf(HTMLElement);
    expect(screen.getByText('€90 a year')).toBeInstanceOf(HTMLElement);
  });

  it('asks for what stands in the address, and opens the offer', async () => {
    const { api, router } = await openPage('?listing=demo:7&excess=0');
    await screen.findByText('Comet 3');

    await userEvent.click(screen.getByRole('radio', { name: /All-round/ }));
    await userEvent.click(
      screen.getByRole('button', { name: 'Ask for this cover' }),
    );

    await expect
      .poll(() => router.url)
      .toBe('/wheels/services/overview/service-offer/demo:new');
    expect(api.writes).toMatchObject([
      {
        body: {
          listingId: 'demo:7',
          choice: { cover: 'All-round', kind: 'vehicle', worth: 8000 },
        },
      },
    ]);
  });

  it('makes sense of an address somebody changed', async () => {
    await openPage('?worth=-4&excess=77&claims=900&cover=Gold');

    expect(await screen.findByRole('radio', { name: '€150' })).toHaveProperty(
      'checked',
      true,
    );
    expect(screen.getByRole('radio', { name: /Comfort/ })).toHaveProperty(
      'checked',
      true,
    );
  });

  async function openPage(query: string) {
    TestBed.configureTestingModule({
      providers: [
        provideInsuranceFakes({
          listings: [
            listingMother.build({
              id: 'demo:7',
              title: 'Comet 3',
              price: { amount: 8000, currency: 'EUR' },
              attributes: { mileage: 42_000 },
            }),
          ],
        }),
        provideRouter([
          { path: 'insurance', component: InsuranceQuotePage },
          { path: '**', children: [] },
        ]),
      ],
    });
    const harness = await RouterTestingHarness.create();
    await harness.navigateByUrl(`/insurance${query}`);
    return {
      api: TestBed.inject(ApiClientFake),
      router: TestBed.inject(Router),
    };
  }
});
