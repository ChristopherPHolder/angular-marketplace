import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { provideApiClientFake } from '@marketplace/core/api/testing';
import { PlacedWidget, provideWidget } from '@marketplace/core/widgets/util';
import {
  OrderRepositoryFake,
  orderMother,
} from '@marketplace/entities/order/testing';
import {
  CircularSeed,
  provideCircularFakes,
} from '@marketplace/sustainability/circular/testing';
import { ItemsDivertedWidget } from '../items-diverted-widget/items-diverted-widget';

describe(ItemsDivertedWidget, () => {
  it('adds up what counts', async () => {
    mountItemsDiverted();
    const bar = await screen.findByRole('progressbar');

    await expect.poll(() => bar.getAttribute('aria-valuenow')).toBe('4');
  });

  it('disappears when there is nothing to show', async () => {
    mountItemsDiverted({
      seed: { orders: [] },
      options: { whenEmpty: 'hide' },
    });

    const words = await screen.findByText('Nothing was passed on yet');
    await expect
      .poll(() => words.closest('[hidden]'))
      .toBeInstanceOf(HTMLElement);
  });

  it('says so instead where that helps', async () => {
    mountItemsDiverted({ seed: { orders: [] } });

    const words = await screen.findByText('Nothing was passed on yet');
    expect(words.closest('[hidden]')).toBeNull();
  });

  it('can be tried again when loading failed', async () => {
    const repository = mountItemsDiverted({ refusal: 503 });
    const again = await screen.findByRole('button', { name: 'Try again' });

    repository.refuse(undefined);
    await userEvent.click(again);

    await expect
      .poll(() => screen.queryByRole('button', { name: 'Try again' }))
      .toBeNull();
  });

  function mountItemsDiverted({
    seed = { orders: orderMother.list(4, { status: 'delivered' }) },
    refusal,
    ...placed
  }: Partial<PlacedWidget> & {
    readonly seed?: CircularSeed;
    readonly refusal?: number;
  } = {}) {
    TestBed.configureTestingModule({
      providers: [
        provideWidget(placed),
        provideCircularFakes(seed),
        provideRouter([{ path: '**', children: [] }]),
        provideApiClientFake(),
      ],
    });
    const repository = TestBed.inject(OrderRepositoryFake);
    repository.refuse(refusal);
    TestBed.createComponent(ItemsDivertedWidget);
    return repository;
  }
});
