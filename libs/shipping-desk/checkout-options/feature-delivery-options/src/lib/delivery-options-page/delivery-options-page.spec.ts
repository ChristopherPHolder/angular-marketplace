import { TestBed } from '@angular/core/testing';
import {
  Router,
  provideRouter,
  withComponentInputBinding,
} from '@angular/router';
import { RouterTestingHarness } from '@angular/router/testing';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { provideApiClientFake } from '@marketplace/core/api/testing';
import { carrierTitle } from '@marketplace/entities/carrier/model';
import {
  CarrierRepositoryFake,
  carrierMother,
} from '@marketplace/entities/carrier/testing';
import {
  CheckoutOptionsSeed,
  provideCheckoutOptionsFakes,
} from '@marketplace/shipping-desk/checkout-options/testing';
import { DeliveryOptionsPage } from '../delivery-options-page/delivery-options-page';

describe(DeliveryOptionsPage, () => {
  it('shows what there is', async () => {
    const carriers = carrierMother.list(3, {});
    await openPage({ carriers });

    expect(
      await screen.findByRole('heading', {
        level: 1,
        name: 'Delivery options',
      }),
    ).toBeInstanceOf(HTMLElement);
    expect(
      (await screen.findAllByText(carrierTitle(carriers[0]))).length,
    ).toBeGreaterThan(0);
  });

  it('finds by words, and keeps them in the address', async () => {
    await openPage({
      carriers: [
        carrierMother.build({ id: 'demo:1', name: 'Lantern' }),
        carrierMother.build({ id: 'demo:2', name: 'Compass' }),
      ],
    });
    await screen.findAllByText('Compass');

    await userEvent.type(screen.getByRole('searchbox'), 'lantern{Enter}');

    await expect.poll(() => screen.queryAllByText('Compass')).toEqual([]);
    expect((await screen.findAllByText('Lantern')).length).toBeGreaterThan(0);
    expect(TestBed.inject(Router).url).toContain('q=lantern');
  });

  it('says so when nothing fits, and shows everything again', async () => {
    await openPage({ carriers: carrierMother.list(2, {}) }, '?q=xyzzy');

    await userEvent.click(
      await screen.findByRole('button', { name: 'Show everything' }),
    );

    await expect.poll(() => screen.queryByText('Nothing fits')).toBeNull();
    expect(TestBed.inject(Router).url).not.toContain('q=');
  });

  it('can be tried again when it fails', async () => {
    const carriers = carrierMother.list(1, {});
    await openPage({ carriers }, '', 503);
    const again = await screen.findByRole('button', { name: 'Try again' });

    TestBed.inject(CarrierRepositoryFake).refuse(undefined);
    await userEvent.click(again);

    expect(
      (await screen.findAllByText(carrierTitle(carriers[0]))).length,
    ).toBeGreaterThan(0);
  });

  it('starts with the filters from the address', async () => {
    const [first, second] = carrierMother.list(2);
    await openPage(
      {
        carriers: [
          { ...first, status: 'setup' },
          { ...second, status: 'active' },
        ],
      },
      '?status=active',
    );

    expect(
      (await screen.findAllByText(carrierTitle(second))).length,
    ).toBeGreaterThan(0);
    expect(screen.queryAllByText(carrierTitle(first))).toEqual([]);
  });

  async function openPage(
    seed: CheckoutOptionsSeed,
    query = '',
    refusal?: number,
  ) {
    TestBed.configureTestingModule({
      providers: [
        provideCheckoutOptionsFakes(seed),
        provideApiClientFake(),
        provideRouter(
          [{ path: 'page', component: DeliveryOptionsPage }],
          withComponentInputBinding(),
        ),
      ],
    });
    TestBed.inject(CarrierRepositoryFake).refuse(refusal);
    await RouterTestingHarness.create(`/page${query}`);
  }
});
