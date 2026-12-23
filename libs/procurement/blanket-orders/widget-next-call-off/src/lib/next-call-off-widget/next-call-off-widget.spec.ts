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
  BlanketOrdersSeed,
  provideBlanketOrdersFakes,
} from '@marketplace/procurement/blanket-orders/testing';
import { NextCallOffWidget } from '../next-call-off-widget/next-call-off-widget';

describe(NextCallOffWidget, () => {
  it('counts down to the next one', async () => {
    mountNextCallOff();

    expect(await screen.findByRole('timer')).toBeInstanceOf(HTMLElement);
  });

  it('says when nothing is coming', async () => {
    mountNextCallOff({ seed: { orders: [] }, options: { whenEmpty: 'say' } });

    expect(await screen.findByText('No call-off is planned')).toBeInstanceOf(
      HTMLElement,
    );
  });

  it('disappears when there is nothing to show', async () => {
    mountNextCallOff({ seed: { orders: [] }, options: { whenEmpty: 'hide' } });

    const words = await screen.findByText('No call-off is planned');
    await expect
      .poll(() => words.closest('[hidden]'))
      .toBeInstanceOf(HTMLElement);
  });

  it('says so instead where that helps', async () => {
    mountNextCallOff({ seed: { orders: [] } });

    const words = await screen.findByText('No call-off is planned');
    expect(words.closest('[hidden]')).toBeNull();
  });

  it('can be tried again when loading failed', async () => {
    const repository = mountNextCallOff({ refusal: 503 });
    const again = await screen.findByRole('button', { name: 'Try again' });

    repository.refuse(undefined);
    await userEvent.click(again);

    await expect
      .poll(() => screen.queryByRole('button', { name: 'Try again' }))
      .toBeNull();
  });

  function mountNextCallOff({
    seed = {
      orders: [
        orderMother.build({ id: 'demo:1', expectedAt: '2030-05-04T10:00:00Z' }),
      ],
    },
    refusal,
    ...placed
  }: Partial<PlacedWidget> & {
    readonly seed?: BlanketOrdersSeed;
    readonly refusal?: number;
  } = {}) {
    TestBed.configureTestingModule({
      providers: [
        provideWidget(placed),
        provideBlanketOrdersFakes(seed),
        provideRouter([{ path: '**', children: [] }]),
        provideApiClientFake(),
      ],
    });
    const repository = TestBed.inject(OrderRepositoryFake);
    repository.refuse(refusal);
    TestBed.createComponent(NextCallOffWidget);
    return repository;
  }
});
