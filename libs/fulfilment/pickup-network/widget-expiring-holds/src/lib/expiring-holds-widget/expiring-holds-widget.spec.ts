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
import { ExpiringHoldsWidget } from '../expiring-holds-widget/expiring-holds-widget';

describe(ExpiringHoldsWidget, () => {
  it('shows no more than the market wants', async () => {
    mountExpiringHolds({ options: { count: 2 } });

    await screen.findAllByText(storeMother.list(1)[0].name);
    expect(screen.queryByText(storeMother.list(3)[2].name)).toBeNull();
  });

  it('leaves the heading to a tab around it', async () => {
    mountExpiringHolds({ label: 'In a tab' });

    await screen.findAllByText(storeMother.list(1)[0].name);
    expect(
      screen.queryByRole('heading', { name: 'Holds about to end' }),
    ).toBeNull();
  });

  it('disappears when there is nothing to show', async () => {
    mountExpiringHolds({
      seed: { stores: [] },
      options: { whenEmpty: 'hide' },
    });

    const words = await screen.findByText('No hold is expiring');
    await expect
      .poll(() => words.closest('[hidden]'))
      .toBeInstanceOf(HTMLElement);
  });

  it('says so instead where that helps', async () => {
    mountExpiringHolds({ seed: { stores: [] } });

    const words = await screen.findByText('No hold is expiring');
    expect(words.closest('[hidden]')).toBeNull();
  });

  it('can be tried again when loading failed', async () => {
    const repository = mountExpiringHolds({ refusal: 503 });
    const again = await screen.findByRole('button', { name: 'Try again' });

    repository.refuse(undefined);
    await userEvent.click(again);

    await expect
      .poll(() => screen.queryByRole('button', { name: 'Try again' }))
      .toBeNull();
  });

  it('says what matters', async () => {
    mountExpiringHolds();

    expect(
      (await screen.findAllByText(storeMother.list(1)[0].name)).length,
    ).toBeGreaterThan(0);
  });

  function mountExpiringHolds({
    seed = { stores: storeMother.list(4, { status: 'on-a-break' }) },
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
    TestBed.createComponent(ExpiringHoldsWidget);
    return repository;
  }
});
