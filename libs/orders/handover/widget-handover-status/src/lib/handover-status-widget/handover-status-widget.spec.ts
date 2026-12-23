import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen, within } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { provideApiClientFake } from '@marketplace/core/api/testing';
import { PlacedWidget, provideWidget } from '@marketplace/core/widgets/util';
import { orderTitle } from '@marketplace/entities/order/model';
import {
  OrderRepositoryFake,
  orderMother,
} from '@marketplace/entities/order/testing';
import {
  HandoverSeed,
  provideHandoverFakes,
} from '@marketplace/orders/handover/testing';
import { HandoverStatusWidget } from '../handover-status-widget/handover-status-widget';

const order = orderMother.build({
  id: 'demo:1',
  status: 'ready',
  deliveryMode: 'pickup',
});

describe(HandoverStatusWidget, () => {
  it('says how far it is', async () => {
    mountHandoverStatus();

    const way = within(await screen.findByRole('list', { name: 'Progress' }));
    const now = way.getByRole('listitem', { current: 'step' });
    expect(now.textContent).toContain('Ready for pickup');
  });

  it('says what happens next', async () => {
    mountHandoverStatus();

    expect(
      await screen.findByText(
        'Bring your ID, and go through the list together before you sign.',
      ),
    ).toBeInstanceOf(HTMLElement);
  });

  it('disappears when there is nothing to show', async () => {
    mountHandoverStatus({ seed: { orders: [] } });

    const words = await screen.findByText('You have nothing to pick up');
    await expect
      .poll(() => words.closest('[hidden]'))
      .toBeInstanceOf(HTMLElement);
  });

  it('says so instead where that helps', async () => {
    mountHandoverStatus({
      seed: { orders: [] },
      options: { whenEmpty: 'say' },
    });

    const words = await screen.findByText('You have nothing to pick up');
    expect(words.closest('[hidden]')).toBeNull();
  });

  it('can be tried again when loading failed', async () => {
    const repository = mountHandoverStatus({ refusal: 503 });
    const again = await screen.findByRole('button', { name: 'Try again' });

    repository.refuse(undefined);
    await userEvent.click(again);

    await expect
      .poll(() => screen.queryByRole('button', { name: 'Try again' }))
      .toBeNull();
  });

  it('says what matters', async () => {
    mountHandoverStatus();

    expect(
      (await screen.findAllByText(orderTitle(order))).length,
    ).toBeGreaterThan(0);
  });

  function mountHandoverStatus({
    seed = { orders: [order] },
    refusal,
    ...placed
  }: Partial<PlacedWidget> & {
    readonly seed?: HandoverSeed;
    readonly refusal?: number;
  } = {}) {
    TestBed.configureTestingModule({
      providers: [
        provideWidget(placed),
        provideHandoverFakes(seed),
        provideRouter([{ path: '**', children: [] }]),
        provideApiClientFake(),
      ],
    });
    const repository = TestBed.inject(OrderRepositoryFake);
    repository.refuse(refusal);
    TestBed.createComponent(HandoverStatusWidget);
    return repository;
  }
});
