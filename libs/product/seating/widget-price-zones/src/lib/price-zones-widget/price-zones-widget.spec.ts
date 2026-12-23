import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { provideApiClientFake } from '@marketplace/core/api/testing';
import { PlacedWidget, provideWidget } from '@marketplace/core/widgets/util';
import {
  SeatingSeed,
  provideSeatingFakes,
} from '@marketplace/product/seating/testing';
import { PriceZonesWidget } from '../price-zones-widget/price-zones-widget';

describe(PriceZonesWidget, () => {
  it('goes on with the one somebody takes', async () => {
    mountPriceZones();

    const links = await screen.findAllByRole('link', {
      name: 'Take seats here',
    });
    expect(links).toHaveLength(3);
    await expect
      .poll(() =>
        new URL(
          links[1].getAttribute('href') ?? '',
          'https://market.example',
        ).searchParams.get('plan'),
      )
      .toBe('Circle');
  });

  it('ticks off what is in which one', async () => {
    mountPriceZones({ design: 'table' });

    const row = await screen.findByRole('row', { name: /^Numbered seats/ });
    expect(
      [...row.querySelectorAll('ds-icon')].map(
        (icon) =>
          icon.getAttribute('aria-label') ??
          icon.querySelector('[aria-label]')?.getAttribute('aria-label'),
      ),
    ).toEqual(['Yes', 'Yes', 'No']);
  });

  it.each(['columns', 'table'])('says what matters as “%s”', async (design) => {
    mountPriceZones({ design });

    expect((await screen.findAllByText('Front stalls')).length).toBeGreaterThan(
      0,
    );
  });

  function mountPriceZones({
    seed = {},
    ...placed
  }: Partial<PlacedWidget> & { readonly seed?: SeatingSeed } = {}) {
    TestBed.configureTestingModule({
      providers: [
        provideWidget(placed),
        provideSeatingFakes(seed),
        provideRouter([{ path: '**', children: [] }]),
        provideApiClientFake(),
      ],
    });
    TestBed.createComponent(PriceZonesWidget);
  }
});
