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
  BackordersSeed,
  provideBackordersFakes,
} from '@marketplace/fulfilment/backorders/testing';
import { CustomersToTellWidget } from '../customers-to-tell-widget/customers-to-tell-widget';

describe(CustomersToTellWidget, () => {
  it('shows no more than the market wants', async () => {
    mountCustomersToTell({ options: { count: 2 } });

    // The list has an order of its own, so any two of them may be the ones shown.
    const names = [...new Set(orderMother.list(4).map((one) => one.number))];
    const shown = () =>
      names.filter((name) => screen.queryAllByText(name).length).length;
    await expect.poll(shown).toBeGreaterThan(0);
    expect(shown()).toBeLessThanOrEqual(2);
  });

  it('leaves the heading to a tab around it', async () => {
    mountCustomersToTell({ label: 'In a tab' });

    await screen.findAllByText(orderMother.list(1)[0].number);
    expect(
      screen.queryByRole('heading', { name: 'Customers to tell' }),
    ).toBeNull();
  });

  it('disappears when there is nothing to show', async () => {
    mountCustomersToTell({
      seed: { orders: [] },
      options: { whenEmpty: 'hide' },
    });

    const words = await screen.findByText('Nobody has to be told');
    await expect
      .poll(() => words.closest('[hidden]'))
      .toBeInstanceOf(HTMLElement);
  });

  it('says so instead where that helps', async () => {
    mountCustomersToTell({ seed: { orders: [] } });

    const words = await screen.findByText('Nobody has to be told');
    expect(words.closest('[hidden]')).toBeNull();
  });

  it('can be tried again when loading failed', async () => {
    const repository = mountCustomersToTell({ refusal: 503 });
    const again = await screen.findByRole('button', { name: 'Try again' });

    repository.refuse(undefined);
    await userEvent.click(again);

    await expect
      .poll(() => screen.queryByRole('button', { name: 'Try again' }))
      .toBeNull();
  });

  it('says what matters', async () => {
    mountCustomersToTell();

    expect(
      (await screen.findAllByText(orderMother.list(1)[0].number)).length,
    ).toBeGreaterThan(0);
  });

  function mountCustomersToTell({
    seed = {
      orders: orderMother.list(4, {
        status: 'paid',
        expectedAt: '2026-03-02T10:00:00Z',
      }),
    },
    refusal,
    ...placed
  }: Partial<PlacedWidget> & {
    readonly seed?: BackordersSeed;
    readonly refusal?: number;
  } = {}) {
    TestBed.configureTestingModule({
      providers: [
        provideWidget(placed),
        provideBackordersFakes(seed),
        provideRouter([{ path: '**', children: [] }]),
        provideApiClientFake(),
      ],
    });
    const repository = TestBed.inject(OrderRepositoryFake);
    repository.refuse(refusal);
    TestBed.createComponent(CustomersToTellWidget);
    return repository;
  }
});
