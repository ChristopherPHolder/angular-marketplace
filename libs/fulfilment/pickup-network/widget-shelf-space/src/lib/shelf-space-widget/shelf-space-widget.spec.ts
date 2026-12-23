import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { provideApiClientFake } from '@marketplace/core/api/testing';
import { PlacedWidget, provideWidget } from '@marketplace/core/widgets/util';
import {
  StoreRepositoryFake,
  storeMother,
} from '@marketplace/entities/store/testing';
import {
  PickupNetworkSeed,
  providePickupNetworkFakes,
} from '@marketplace/fulfilment/pickup-network/testing';
import { ShelfSpaceWidget } from '../shelf-space-widget/shelf-space-widget';

const storesInTest = [
  storeMother.build({ id: 'demo:1', name: 'Station kiosk', area: 60 }),
  storeMother.build({ id: 'demo:2', name: 'Market hall', area: 35 }),
  storeMother.build({ id: 'demo:3', name: 'Bakery', area: 12 }),
];

describe(ShelfSpaceWidget, () => {
  it('starts with the largest', async () => {
    mountShelfSpace();

    const rows = await screen.findAllByRole('rowheader');
    expect(rows).toHaveLength(3);
    expect(rows[0].textContent).toContain('Station kiosk');
  });

  it('disappears when there is nothing to show', async () => {
    mountShelfSpace({ seed: { stores: [] }, options: { whenEmpty: 'hide' } });

    const words = await screen.findByText('No places yet');
    await expect
      .poll(() => words.closest('[hidden]'))
      .toBeInstanceOf(HTMLElement);
  });

  it('says so instead where that helps', async () => {
    mountShelfSpace({ seed: { stores: [] } });

    const words = await screen.findByText('No places yet');
    expect(words.closest('[hidden]')).toBeNull();
  });

  it('can be tried again when loading failed', async () => {
    const repository = mountShelfSpace({ refusal: 503 });
    const again = await screen.findByRole('button', { name: 'Try again' });

    repository.refuse(undefined);
    await userEvent.click(again);

    await expect
      .poll(() => screen.queryByRole('button', { name: 'Try again' }))
      .toBeNull();
  });

  function mountShelfSpace({
    seed = { stores: storesInTest },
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
    const repository = TestBed.inject(StoreRepositoryFake);
    repository.refuse(refusal);
    TestBed.createComponent(ShelfSpaceWidget);
    return repository;
  }
});
