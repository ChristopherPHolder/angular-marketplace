import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { RouterTestingHarness } from '@angular/router/testing';
import { provideErrorReporting } from '@marketplace/core/errors/data-access';
import { provideLayouts } from '@marketplace/core/layout/data-access';
import { providePermissionsFake } from '@marketplace/core/permissions/testing';
import { provideWidgetRegistryFake } from '@marketplace/core/widgets/testing';
import { ORDER_KIND } from '@marketplace/entities/order/model';
import {
  OrderRepositoryFake,
  orderMother,
  provideOrderRepositoryFake,
} from '@marketplace/entities/order/testing';
import { RecordGroup } from '@marketplace/records/parts/util';
import { screen, within } from '@testing-library/dom';
import userEvent from '@testing-library/user-event';
import { recordRoutes } from './record-routes';

describe(recordRoutes, () => {
  it('starts with the first kind and links to the others', async () => {
    const { harness } = await openMarket();

    await harness.navigateByUrl('/');

    expect(
      await screen.findByRole('heading', { level: 1, name: 'Orders' }),
    ).toBeInstanceOf(HTMLElement);
    const others = screen.getByRole('navigation', { name: 'Other records' });
    expect(within(others).getAllByRole('link')).toHaveLength(1);
    expect(
      within(others).getByRole('link', { name: 'Old orders' }),
    ).toBeInstanceOf(HTMLElement);
  });

  it('shows the list again after another way of looking at it', async () => {
    const { harness, order } = await openMarket();
    await harness.navigateByUrl('/orders');
    const link = { name: new RegExp(ORDER_KIND.titleOf(order)) };
    await screen.findByRole('link', link);

    await userEvent.click(screen.getByRole('tab', { name: 'Many at once' }));
    await expect.poll(() => screen.queryByRole('link', link)).toBeNull();
    await userEvent.click(screen.getByRole('tab', { name: 'List' }));

    expect(await screen.findByRole('link', link)).toBeInstanceOf(HTMLElement);
  });

  it('moves several on at once', async () => {
    const { harness, repository, order } = await openMarket();
    await harness.navigateByUrl('/orders');

    await userEvent.click(
      await screen.findByRole('tab', { name: 'Many at once' }),
    );
    await userEvent.click(screen.getByRole('button', { name: 'Choose all' }));
    await userEvent.click(await screen.findByRole('button', { name: 'Paid' }));

    await expect
      .poll(async () => (await repository.get(order.id)).status)
      .toBe('paid');
  });

  it('saves what somebody changed about one', async () => {
    const { harness, repository, order } = await openMarket();
    await harness.navigateByUrl(`/orders/${order.id}`);

    await userEvent.click(
      await screen.findByRole('tab', { name: 'Quick edit' }),
    );
    const note = await screen.findByRole('textbox', { name: 'Note' });
    await userEvent.clear(note);
    await userEvent.type(note, 'Ring twice');
    await userEvent.click(screen.getByRole('button', { name: 'Save changes' }));

    await expect
      .poll(async () => (await repository.get(order.id)).note)
      .toBe('Ring twice');
  });

  it('only shows things to people who may not change them', async () => {
    const { harness, order } = await openMarket({ may: ['view'] });

    await harness.navigateByUrl(`/orders/${order.id}`);

    await screen.findByRole('heading', {
      level: 1,
      name: ORDER_KIND.titleOf(order),
    });
    expect(screen.queryByRole('tab', { name: 'Quick edit' })).toBeNull();
  });

  it('can be tried again when loading failed', async () => {
    const { harness, repository, order } = await openMarket();
    repository.refuse(503);
    await harness.navigateByUrl('/orders');
    const again = await screen.findByRole('button', { name: 'Try again' });

    repository.refuse(undefined);
    await userEvent.click(again);

    expect(
      await screen.findByRole('link', {
        name: new RegExp(ORDER_KIND.titleOf(order)),
      }),
    ).toBeInstanceOf(HTMLElement);
  });

  async function openMarket({ may = ['view', 'manage'] } = {}) {
    TestBed.configureTestingModule({
      providers: [
        provideOrderRepositoryFake(),
        providePermissionsFake(...may.map((what) => `records.sales.${what}`)),
        provideErrorReporting(),
        provideLayouts([]),
        provideWidgetRegistryFake(),
        provideRouter(recordRoutes(GROUP)),
      ],
    });
    const order = orderMother.build({ status: 'placed' });
    const repository = TestBed.inject(OrderRepositoryFake);
    repository.set([order]);
    return { harness: await RouterTestingHarness.create(), repository, order };
  }
});

const GROUP: RecordGroup = {
  domain: 'sales',
  entries: [
    {
      kind: 'order',
      path: 'orders',
      page: 'order-record',
      label: 'Order',
      labelMany: 'Orders',
    },
    {
      kind: 'order',
      path: 'old-orders',
      page: 'old-order-record',
      label: 'Old order',
      labelMany: 'Old orders',
    },
  ],
};
