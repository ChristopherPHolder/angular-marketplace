import { inputBinding, outputBinding } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { fillInForm } from '@marketplace/core/forms/testing';
import { PlacedWidget, provideWidget } from '@marketplace/core/widgets/util';
import { ORDER_KIND } from '@marketplace/entities/order/model';
import {
  OrderRepositoryFake,
  orderMother,
} from '@marketplace/entities/order/testing';
import {
  HistorySeed,
  provideHistoryFakes,
} from '@marketplace/orders/history/testing';
import { screen, within } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { LatestOrderOptions } from '../latest-order-options';
import { LatestOrderSettings } from '../latest-order-settings/latest-order-settings';
import { LatestOrderWidget } from '../latest-order-widget/latest-order-widget';

const order = orderMother.build({ id: 'demo:1', status: 'shipped' });

describe(LatestOrderWidget, () => {
  it('says how far it is', async () => {
    mountLatestOrder();

    const way = within(await screen.findByRole('list', { name: 'Progress' }));
    const now = way.getByRole('listitem', { current: 'step' });
    expect(now.textContent).toContain('On its way');
  });

  it('takes note when somebody has it', async () => {
    const repository = mountLatestOrder({
      seed: { orders: [{ ...order, status: 'ready' }] },
    });

    await userEvent.click(
      await screen.findByRole('button', { name: 'I have it' }),
    );

    await expect
      .poll(() => repository.all())
      .toMatchObject([{ status: 'delivered' }]);
  });

  it('disappears when there is nothing to show', async () => {
    mountLatestOrder({ seed: { orders: [] } });

    const words = await screen.findByText('You haven’t ordered anything yet');
    await expect
      .poll(() => words.closest('[hidden]'))
      .toBeInstanceOf(HTMLElement);
  });

  it('says so instead where that helps', async () => {
    mountLatestOrder({ seed: { orders: [] }, options: { whenEmpty: 'say' } });

    const words = await screen.findByText('You haven’t ordered anything yet');
    expect(words.closest('[hidden]')).toBeNull();
  });

  it('can be tried again when loading failed', async () => {
    const repository = mountLatestOrder({ refusal: 503 });
    const again = await screen.findByRole('button', { name: 'Try again' });

    repository.refuse(undefined);
    await userEvent.click(again);

    await expect
      .poll(() => screen.queryByRole('button', { name: 'Try again' }))
      .toBeNull();
  });

  it('says what matters', async () => {
    mountLatestOrder();

    expect(
      (await screen.findAllByText(ORDER_KIND.titleOf(order))).length,
    ).toBeGreaterThan(0);
  });

  it('hands over what was changed in the studio', async () => {
    const optionsChange = mountSettings({});

    await fillInForm({ Heading: 'Something of our own' });
    await userEvent.click(
      screen.getByRole('button', { name: 'Use these settings' }),
    );

    await expect
      .poll(() => optionsChange.mock.lastCall?.[0])
      .toMatchObject({ title: 'Something of our own' });
  });

  function mountLatestOrder({
    seed = { orders: [order] },
    refusal,
    ...placed
  }: Partial<PlacedWidget> & {
    readonly seed?: HistorySeed;
    readonly refusal?: number;
  } = {}) {
    TestBed.configureTestingModule({
      providers: [
        provideWidget(placed),
        provideHistoryFakes(seed),
        provideRouter([{ path: '**', children: [] }]),
      ],
    });
    const repository = TestBed.inject(OrderRepositoryFake);
    repository.refuse(refusal);
    TestBed.createComponent(LatestOrderWidget);
    return repository;
  }

  function mountSettings(options: Partial<LatestOrderOptions>) {
    const optionsChange =
      vi.fn<(options: Partial<LatestOrderOptions>) => void>();
    TestBed.createComponent(LatestOrderSettings, {
      bindings: [
        inputBinding('options', () => options),
        outputBinding('optionsChange', optionsChange),
      ],
    });
    return optionsChange;
  }
});
