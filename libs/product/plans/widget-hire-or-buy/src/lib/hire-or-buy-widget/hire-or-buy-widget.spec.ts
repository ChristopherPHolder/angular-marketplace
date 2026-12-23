import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { provideApiClientFake } from '@marketplace/core/api/testing';
import { PlacedWidget, provideWidget } from '@marketplace/core/widgets/util';
import {
  PlansSeed,
  providePlansFakes,
} from '@marketplace/product/plans/testing';
import { HireOrBuyWidget } from '../hire-or-buy-widget/hire-or-buy-widget';

describe(HireOrBuyWidget, () => {
  it('goes on with the one somebody takes', async () => {
    mountHireOrBuy();

    const links = await screen.findAllByRole('link', {
      name: 'Go on like this',
    });
    expect(links).toHaveLength(3);
    await expect
      .poll(() =>
        new URL(
          links[1].getAttribute('href') ?? '',
          'https://market.example',
        ).searchParams.get('plan'),
      )
      .toBe('Hire for a month');
  });

  it('ticks off what is in which one', async () => {
    mountHireOrBuy({ design: 'table' });

    const row = await screen.findByRole('row', {
      name: /^Swapped if it breaks/,
    });
    expect(
      [...row.querySelectorAll('ds-icon')].map(
        (icon) =>
          icon.getAttribute('aria-label') ??
          icon.querySelector('[aria-label]')?.getAttribute('aria-label'),
      ),
    ).toEqual(['No', 'Yes', 'No']);
  });

  it.each(['columns', 'table'])('says what matters as “%s”', async (design) => {
    mountHireOrBuy({ design });

    expect(
      (await screen.findAllByText('Hire for a day')).length,
    ).toBeGreaterThan(0);
  });

  function mountHireOrBuy({
    seed = {},
    ...placed
  }: Partial<PlacedWidget> & { readonly seed?: PlansSeed } = {}) {
    TestBed.configureTestingModule({
      providers: [
        provideWidget(placed),
        providePlansFakes(seed),
        provideRouter([{ path: '**', children: [] }]),
        provideApiClientFake(),
      ],
    });
    TestBed.createComponent(HireOrBuyWidget);
  }
});
