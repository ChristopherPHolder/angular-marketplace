import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen, within } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import {
  ActionsFake,
  provideActionsFake,
} from '@marketplace/core/actions/testing';
import { provideApiClientFake } from '@marketplace/core/api/testing';
import { provideMarket } from '@marketplace/core/configuration/testing';
import { euros } from '@marketplace/core/kinds/testing';
import { provideNoLayouts } from '@marketplace/core/layout/testing';
import { provideSignedInUser } from '@marketplace/core/session/testing';
import { provideTrackerFake } from '@marketplace/core/tracking/testing';
import { provideWidgetRegistryFake } from '@marketplace/core/widgets/testing';
import { provideMetricRepositoryFake } from '@marketplace/entities/metric/testing';
import { Order } from '@marketplace/entities/order/model';
import {
  OrderRepositoryFake,
  orderMother,
  provideOrderRepositoryFake,
} from '@marketplace/entities/order/testing';
import { CustomersPage } from './customers-page';

const bought = (buyerName: string, amount: number, daysAgo: number): Order =>
  orderMother.build({
    id: `demo:${buyerName}-${daysAgo}`,
    buyerId: `demo:${buyerName}`,
    buyerName,
    status: 'delivered',
    subtotal: euros(amount),
    placedAt: new Date(Date.now() - daysAgo * 86_400_000).toISOString(),
  });

const ORDERS = [
  bought('Ada Field', 40, 2),
  bought('Ada Field', 60, 200),
  bought('Ben Moss', 300, 100),
  bought('Cleo Hart', 20, 5),
];

describe(CustomersPage, () => {
  it('shows who bought something, whoever spent most first', async () => {
    await mountPage();

    expect(await names()).toEqual(['Ben Moss', 'Ada Field', 'Cleo Hart']);
    expect(screen.getByText('Spent on average').nextSibling?.textContent).toBe(
      '€140',
    );
  });

  it('shows only those who came back', async () => {
    await mountPage();

    await userEvent.click(
      await screen.findByRole('radio', { name: 'Came back' }),
    );

    await expect.poll(names).toEqual(['Ada Field']);
  });

  it('shows who hasn’t been here for a while', async () => {
    await mountPage();

    await userEvent.click(
      await screen.findByRole('radio', { name: 'Quiet lately' }),
    );

    await expect.poll(names).toEqual(['Ben Moss']);
  });

  it('finds somebody by name, and everybody again', async () => {
    await mountPage();

    await userEvent.type(await screen.findByRole('searchbox'), 'zoe');
    await userEvent.click(
      await screen.findByRole('button', { name: 'Show everything' }),
    );

    await expect.poll(names).toHaveLength(3);
  });

  it('writes to somebody about the last thing they bought', async () => {
    await mountPage();

    await userEvent.click(
      await screen.findByRole('button', { name: 'Write to Ada Field' }),
    );

    expect(TestBed.inject(ActionsFake).ran()).toContainEqual({
      name: 'message.start',
      params: { orderId: 'demo:Ada Field-2', userId: 'demo:Ada Field' },
    });
  });

  it('says so when nobody has bought anything', async () => {
    await mountPage([]);

    expect(
      await screen.findByText('Nobody has bought from you yet'),
    ).toBeInstanceOf(HTMLElement);
  });

  async function names() {
    const list = await screen.findByRole('list', { name: '' });
    return within(list)
      .getAllByRole('heading')
      .map(({ textContent }) => textContent?.replace('Came back', '').trim());
  }

  async function mountPage(orders: readonly Order[] = ORDERS) {
    TestBed.configureTestingModule({
      providers: [
        provideRouter([]),
        provideMarket({ market: 'wheels', name: 'Wheels' }),
        provideSignedInUser({ id: 'demo:1', name: 'Ada', permissions: [] }),
        provideApiClientFake(),
        provideActionsFake(),
        provideTrackerFake(),
        provideWidgetRegistryFake(),
        provideNoLayouts(),
        provideMetricRepositoryFake(),
        provideOrderRepositoryFake(),
      ],
    });
    TestBed.inject(OrderRepositoryFake).set(orders);
    TestBed.createComponent(CustomersPage);
  }
});
