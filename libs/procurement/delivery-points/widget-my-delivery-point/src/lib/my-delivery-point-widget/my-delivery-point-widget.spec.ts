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
  DeliveryPointsSeed,
  provideDeliveryPointsFakes,
} from '@marketplace/procurement/delivery-points/testing';
import { MyDeliveryPointWidget } from '../my-delivery-point-widget/my-delivery-point-widget';

describe(MyDeliveryPointWidget, () => {
  it('disappears when there is nothing to show', async () => {
    mountMyDeliveryPoint({
      seed: { addresses: [] },
      options: { whenEmpty: 'hide' },
    });

    const words = await screen.findByText('You have no delivery point yet');
    await expect
      .poll(() => words.closest('[hidden]'))
      .toBeInstanceOf(HTMLElement);
  });

  it('says so instead where that helps', async () => {
    mountMyDeliveryPoint({ seed: { addresses: [] } });

    const words = await screen.findByText('You have no delivery point yet');
    expect(words.closest('[hidden]')).toBeNull();
  });

  it('can be tried again when loading failed', async () => {
    const repository = mountMyDeliveryPoint({ refusal: 503 });
    const again = await screen.findByRole('button', { name: 'Try again' });

    repository.refuse(undefined);
    await userEvent.click(again);

    await expect
      .poll(() => screen.queryByRole('button', { name: 'Try again' }))
      .toBeNull();
  });

  it('says what matters', async () => {
    mountMyDeliveryPoint();

    expect(
      (
        await screen.findAllByText(addressMother.list(1)[0].street, {
          exact: false,
        })
      ).length,
    ).toBeGreaterThan(0);
  });

  function mountMyDeliveryPoint({
    seed = { addresses: addressMother.list(4, { userId: 'demo:1' }) },
    refusal,
    ...placed
  }: Partial<PlacedWidget> & {
    readonly seed?: DeliveryPointsSeed;
    readonly refusal?: number;
  } = {}) {
    TestBed.configureTestingModule({
      providers: [
        provideWidget(placed),
        provideDeliveryPointsFakes(seed),
        provideRouter([{ path: '**', children: [] }]),
        provideApiClientFake(),
      ],
    });
    const repository = TestBed.inject(AddressRepositoryFake);
    repository.refuse(refusal);
    TestBed.createComponent(MyDeliveryPointWidget);
    return repository;
  }
});
