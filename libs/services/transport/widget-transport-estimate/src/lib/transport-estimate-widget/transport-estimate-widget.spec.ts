import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { PageState } from '@marketplace/core/page-state/util';
import { provideWidget } from '@marketplace/core/widgets/util';
import { PRICE_PARTS } from '@marketplace/entities/listing/model';
import { listingMother } from '@marketplace/entities/listing/testing';
import { provideTransportFakes } from '@marketplace/services/transport/testing';
import { TransportEstimateWidget } from './transport-estimate-widget';

describe(TransportEstimateWidget, () => {
  it('knows the price once somebody says where they are', async () => {
    mountWidget({ mileage: 42_000 });

    await sayWhere();

    // 60 + 145 km × 1.70 for 1,400 kg is 306.50, and a fifth less on a tour.
    expect(await screen.findByText('€245')).toBeInstanceOf(HTMLElement);
    expect(
      screen
        .getByRole('link', { name: 'Other days and prices' })
        .getAttribute('href'),
    ).toContain('/wheels/services/transport?listing=demo:7&to=Mill');
  });

  it('adds it to the price of the page only when somebody wants that', async () => {
    mountWidget({ mileage: 42_000 });
    const parts = TestBed.inject(PageState).list(PRICE_PARTS);
    await sayWhere();
    const wanted = await screen.findByRole('switch', {
      name: 'Add it to the price',
    });
    expect(parts()).toEqual([]);

    await userEvent.click(wanted);

    await expect
      .poll(() => parts().map(({ amount, per }) => [amount.amount, per]))
      .toEqual([[245, 'once']]);
  });

  it('is not there for a home', async () => {
    const element = mountWidget({ rooms: 3 });

    await expect.poll(() => element.hidden).toBe(true);
  });

  async function sayWhere() {
    await userEvent.type(await screen.findByRole('combobox'), 'Mill');
    await userEvent.keyboard('[Enter]');
  }

  function mountWidget(attributes: Record<string, number>): HTMLElement {
    TestBed.configureTestingModule({
      providers: [
        provideWidget({ context: { listingId: 'demo:7' } }),
        provideTransportFakes({
          listings: [
            listingMother.build({
              id: 'demo:7',
              attributes,
              location: {
                city: 'Tarnwick',
                country: 'NL',
                coordinates: { latitude: 40, longitude: -30 },
              },
            }),
          ],
        }),
        provideRouter([]),
      ],
    });
    return TestBed.createComponent(TransportEstimateWidget).nativeElement;
  }
});
