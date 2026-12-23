import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { provideApiClientFake } from '@marketplace/core/api/testing';
import { PlacedWidget, provideWidget } from '@marketplace/core/widgets/util';
import {
  AddressRepositoryFake,
  addressMother,
} from '@marketplace/entities/address/testing';
import {
  PickupNetworkSeed,
  providePickupNetworkFakes,
} from '@marketplace/fulfilment/pickup-network/testing';
import { NearestPointWidget } from '../nearest-point-widget/nearest-point-widget';

describe(NearestPointWidget, () => {
  it('disappears when there is nothing to show', async () => {
    mountNearestPoint({
      seed: { addresses: [] },
      options: { whenEmpty: 'hide' },
    });

    const words = await screen.findByText('No pickup points yet');
    await expect
      .poll(() => words.closest('[hidden]'))
      .toBeInstanceOf(HTMLElement);
  });

  it('says so instead where that helps', async () => {
    mountNearestPoint({ seed: { addresses: [] } });

    const words = await screen.findByText('No pickup points yet');
    expect(words.closest('[hidden]')).toBeNull();
  });

  it('can be tried again when loading failed', async () => {
    const repository = mountNearestPoint({ refusal: 503 });
    const again = await screen.findByRole('button', { name: 'Try again' });

    repository.refuse(undefined);
    await userEvent.click(again);

    await expect
      .poll(() => screen.queryByRole('button', { name: 'Try again' }))
      .toBeNull();
  });

  it('says what matters', async () => {
    mountNearestPoint();

    expect(
      (
        await screen.findAllByText(addressMother.list(1)[0].street, {
          exact: false,
        })
      ).length,
    ).toBeGreaterThan(0);
  });

  function mountNearestPoint({
    seed = { addresses: addressMother.list(4) },
    refusal,
    ...placed
  }: Partial<PlacedWidget> & {
    readonly seed?: PickupNetworkSeed;
    readonly refusal?: number;
  } = {}) {
    TestBed.configureTestingModule({
      providers: [
        provideWidget(placed),
        providePickupNetworkFakes(seed),
        provideRouter([{ path: '**', children: [] }]),
        provideApiClientFake(),
      ],
    });
    const repository = TestBed.inject(AddressRepositoryFake);
    repository.refuse(refusal);
    TestBed.createComponent(NearestPointWidget);
    return repository;
  }
});
