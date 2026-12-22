import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { PlacedWidget, provideWidget } from '@marketplace/core/widgets/util';
import {
  OrderRepositoryFake,
  orderMother,
} from '@marketplace/entities/order/testing';
import {
  ReturnsSeed,
  provideReturnsFakes,
} from '@marketplace/orders/returns/testing';
import { ReturnEligibilityWidget } from '../return-eligibility-widget/return-eligibility-widget';

const order = orderMother.build({
  id: 'demo:1',
  status: 'delivered',
  expectedAt: new Date(Date.now() - 10 * 86_400_000).toISOString(),
});

describe(ReturnEligibilityWidget, () => {
  it('marks where this one stands', async () => {
    mountReturnEligibility();

    const here = await screen.findByRole('listitem', { current: true });
    expect(here.textContent.trim()).toBe('Take your time');
  });

  it('disappears when there is nothing to show', async () => {
    mountReturnEligibility({
      seed: { orders: [{ ...order, status: 'cancelled' }] },
      options: { whenEmpty: 'hide' },
    });

    const words = await screen.findByText('This order can’t be sent back');
    await expect
      .poll(() => words.closest('[hidden]'))
      .toBeInstanceOf(HTMLElement);
  });

  it('says so instead where that helps', async () => {
    mountReturnEligibility({
      seed: { orders: [{ ...order, status: 'cancelled' }] },
    });

    const words = await screen.findByText('This order can’t be sent back');
    expect(words.closest('[hidden]')).toBeNull();
  });

  it('needs a page that is about one', async () => {
    mountReturnEligibility({ context: {} });

    expect(await screen.findByText('Open an order to see this')).toBeInstanceOf(
      HTMLElement,
    );
  });

  it('can be tried again when loading failed', async () => {
    const repository = mountReturnEligibility({ refusal: 503 });
    const again = await screen.findByRole('button', { name: 'Try again' });

    repository.refuse(undefined);
    await userEvent.click(again);

    await expect
      .poll(() => screen.queryByRole('button', { name: 'Try again' }))
      .toBeNull();
  });

  it('says what matters', async () => {
    mountReturnEligibility();

    expect(
      (await screen.findAllByText(/Take your time/)).length,
    ).toBeGreaterThan(0);
  });

  function mountReturnEligibility({
    seed = { orders: [order] },
    refusal,
    ...placed
  }: Partial<PlacedWidget> & {
    readonly seed?: ReturnsSeed;
    readonly refusal?: number;
  } = {}) {
    TestBed.configureTestingModule({
      providers: [
        provideWidget({ context: { orderId: 'demo:1' }, ...placed }),
        provideReturnsFakes(seed),
        provideRouter([{ path: '**', children: [] }]),
      ],
    });
    const repository = TestBed.inject(OrderRepositoryFake);
    repository.refuse(refusal);
    TestBed.createComponent(ReturnEligibilityWidget);
    return repository;
  }
});
