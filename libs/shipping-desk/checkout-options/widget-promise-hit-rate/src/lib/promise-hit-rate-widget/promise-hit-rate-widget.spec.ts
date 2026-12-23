import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { provideApiClientFake } from '@marketplace/core/api/testing';
import { PlacedWidget, provideWidget } from '@marketplace/core/widgets/util';
import {
  CarrierRepositoryFake,
  carrierMother,
} from '@marketplace/entities/carrier/testing';
import {
  CheckoutOptionsSeed,
  provideCheckoutOptionsFakes,
} from '@marketplace/shipping-desk/checkout-options/testing';
import { PromiseHitRateWidget } from '../promise-hit-rate-widget/promise-hit-rate-widget';

const carriersInTest = [
  carrierMother.build({ id: 'demo:1', name: 'ParcelNow', onTime: 98 }),
  carrierMother.build({ id: 'demo:2', name: 'Greenline', onTime: 94 }),
  carrierMother.build({ id: 'demo:3', name: 'Roadrunner', onTime: 87 }),
];

describe(PromiseHitRateWidget, () => {
  it('starts with the largest', async () => {
    mountPromiseHitRate();

    const rows = await screen.findAllByRole('rowheader');
    expect(rows).toHaveLength(3);
    expect(rows[0].textContent).toContain('ParcelNow');
  });

  it('disappears when there is nothing to show', async () => {
    mountPromiseHitRate({
      seed: { carriers: [] },
      options: { whenEmpty: 'hide' },
    });

    const words = await screen.findByText('No carriers yet');
    await expect
      .poll(() => words.closest('[hidden]'))
      .toBeInstanceOf(HTMLElement);
  });

  it('says so instead where that helps', async () => {
    mountPromiseHitRate({ seed: { carriers: [] } });

    const words = await screen.findByText('No carriers yet');
    expect(words.closest('[hidden]')).toBeNull();
  });

  it('can be tried again when loading failed', async () => {
    const repository = mountPromiseHitRate({ refusal: 503 });
    const again = await screen.findByRole('button', { name: 'Try again' });

    repository.refuse(undefined);
    await userEvent.click(again);

    await expect
      .poll(() => screen.queryByRole('button', { name: 'Try again' }))
      .toBeNull();
  });

  function mountPromiseHitRate({
    seed = { carriers: carriersInTest },
    refusal,
    ...placed
  }: Partial<PlacedWidget> & {
    readonly seed?: CheckoutOptionsSeed;
    readonly refusal?: number;
  } = {}) {
    TestBed.configureTestingModule({
      providers: [
        provideWidget(placed),
        provideCheckoutOptionsFakes(seed),
        provideRouter([{ path: '**', children: [] }]),
        provideApiClientFake(),
      ],
    });
    const repository = TestBed.inject(CarrierRepositoryFake);
    repository.refuse(refusal);
    TestBed.createComponent(PromiseHitRateWidget);
    return repository;
  }
});
