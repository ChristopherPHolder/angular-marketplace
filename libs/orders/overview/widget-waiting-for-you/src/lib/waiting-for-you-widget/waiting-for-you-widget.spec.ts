import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { PlacedWidget, provideWidget } from '@marketplace/core/widgets/util';
import { orderMother } from '@marketplace/entities/order/testing';
import {
  OverviewSeed,
  provideOverviewFakes,
} from '@marketplace/orders/overview/testing';
import { WaitingForYouWidget } from '../waiting-for-you-widget/waiting-for-you-widget';

describe(WaitingForYouWidget, () => {
  it('counts what there is', async () => {
    mountWaitingForYou();
    const first = await screen.findByRole('link', { name: /Ready for pickup/ });

    await expect.poll(() => first.textContent).toContain('2');
    await expect
      .poll(() => first.getAttribute('href'))
      .toBe('/wheels/orders/history');
  });

  it('has a line for each, with its number', async () => {
    mountWaitingForYou();

    expect(await screen.findAllByRole('listitem')).toHaveLength(3);
    await expect
      .poll(
        () =>
          screen.getByRole('link', { name: /Waiting for your payment/ })
            .textContent,
      )
      .toContain('1');
  });

  function mountWaitingForYou({
    seed = {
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
