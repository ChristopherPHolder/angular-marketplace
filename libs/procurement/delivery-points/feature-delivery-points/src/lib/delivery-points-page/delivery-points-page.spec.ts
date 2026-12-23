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
import { addressTitle } from '@marketplace/entities/address/model';
import {
  AddressRepositoryFake,
  addressMother,
} from '@marketplace/entities/address/testing';
import {
  DeliveryPointsSeed,
  provideDeliveryPointsFakes,
} from '@marketplace/procurement/delivery-points/testing';
import { DeliveryPointsPage } from '../delivery-points-page/delivery-points-page';

describe(DeliveryPointsPage, () => {
  it('shows what there is', async () => {
    const addresses = addressMother.list(3, {});
    await openPage({ addresses });

    expect(
      await screen.findByRole('heading', { level: 1, name: 'Delivery points' }),
    ).toBeInstanceOf(HTMLElement);
    expect(
      (await screen.findAllByText(addressTitle(addresses[0]))).length,
    ).toBeGreaterThan(0);
  });

  it('says so when nothing fits, and shows everything again', async () => {
    await openPage({ addresses: addressMother.list(2, {}) }, '?q=xyzzy');

    await userEvent.click(
      await screen.findByRole('button', { name: 'Show everything' }),
    );

    await expect.poll(() => screen.queryByText('Nothing fits')).toBeNull();
    expect(TestBed.inject(Router).url).not.toContain('q=');
  });

  it('can be tried again when it fails', async () => {
    const addresses = addressMother.list(1, {});
    await openPage({ addresses }, '', 503);
    const again = await screen.findByRole('button', { name: 'Try again' });

    TestBed.inject(AddressRepositoryFake).refuse(undefined);
    await userEvent.click(again);

    expect(
      (await screen.findAllByText(addressTitle(addresses[0]))).length,
    ).toBeGreaterThan(0);
  });

  async function openPage(
    seed: DeliveryPointsSeed,
    query = '',
    refusal?: number,
  ) {
    TestBed.configureTestingModule({
      providers: [
        provideDeliveryPointsFakes(seed),
        provideApiClientFake(),
        provideRouter(
          [{ path: 'page', component: DeliveryPointsPage }],
          withComponentInputBinding(),
        ),
      ],
    });
    TestBed.inject(AddressRepositoryFake).refuse(refusal);
    await RouterTestingHarness.create(`/page${query}`);
  }
});
