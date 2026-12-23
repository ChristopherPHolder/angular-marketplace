import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { PlacedWidget, provideWidget } from '@marketplace/core/widgets/util';
import { orderMother } from '@marketplace/entities/order/testing';
import {
  OverviewSeed,
  provideOverviewFakes,
} from '@marketplace/orders/overview/testing';
import { WaitingForYouWidget } from './waiting-for-you-widget';

describe(WaitingForYouWidget, () => {
  it('names a few, and leads to the rest', async () => {
    mountWaitingForYou({ options: { most: 1 } });

    expect(await screen.findAllByRole('listitem')).toHaveLength(1);
    const all = screen.getByRole('link', { name: 'See all 3' });
    await expect
      .poll(() => all.getAttribute('href'))
      .toBe('/wheels/orders/overview');
  });

  it('disappears when everybody else is busy', async () => {
    mountWaitingForYou({ seed: { orders: [], claims: [] } });

    const words = await screen.findByText('Nothing waits for you');

    await expect
      .poll(() => words.closest('[hidden]'))
      .toBeInstanceOf(HTMLElement);
  });

  it('says so instead where that helps', async () => {
    mountWaitingForYou({
      seed: { orders: [], claims: [] },
      options: { whenEmpty: 'say' },
    });

    const words = await screen.findByText('Nothing waits for you');

    expect(words.closest('[hidden]')).toBeNull();
  });

  function mountWaitingForYou({
    seed = {
      claims: [],
      orders: [
        ...orderMother.list(2, { status: 'ready' }),
        orderMother.build({ id: 'demo:9', status: 'placed' }),
      ],
    },
    ...placed
  }: Partial<PlacedWidget> & { readonly seed?: OverviewSeed } = {}) {
    TestBed.configureTestingModule({
      providers: [
        provideWidget(placed),
        provideOverviewFakes(seed),
        provideRouter([{ path: '**', children: [] }]),
      ],
    });
    TestBed.createComponent(WaitingForYouWidget);
  }
});
