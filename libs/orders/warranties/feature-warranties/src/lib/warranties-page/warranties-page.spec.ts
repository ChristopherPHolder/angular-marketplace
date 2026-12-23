import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { provideMarket } from '@marketplace/core/configuration/testing';
import { Order } from '@marketplace/entities/order/model';
import {
  OrderRepositoryFake,
  orderMother,
} from '@marketplace/entities/order/testing';
import { provideWarrantiesFakes } from '@marketplace/orders/warranties/testing';
import { WarrantiesPage } from './warranties-page';

const DAY = 86_400_000;

describe(WarrantiesPage, () => {
  it('says what is covered, what ends soon and what is over', async () => {
    openPage([
      bought('Lamp', 100),
      bought('Kettle', 700),
      bought('Chair', 900),
    ]);

    await screen.findByRole('heading', { name: 'Ends soon' });

    expect(
      screen
        .getAllByRole('heading', { level: 3 })
        .map(({ textContent }) => textContent.trim()),
    ).toEqual(['Kettle', 'Lamp', 'Chair']);
  });

  it('leads from something broken to its claim', async () => {
    openPage([bought('Lamp', 100), bought('Chair', 900)]);

    const link = await screen.findByRole('link', { name: 'Report Lamp' });

    await expect
      .poll(() => link.getAttribute('href'))
      .toContain('orders/claims/open-a-claim?orderId=demo:Lamp&wish=repair');
    expect(screen.queryByRole('link', { name: 'Report Chair' })).toBeNull();
  });

  it('finds one thing among many', async () => {
    openPage(
      ['Lamp', 'Kettle', 'Chair', 'Radio', 'Drill', 'Boots', 'Clock'].map(
        (name) => bought(name, 100),
      ),
    );

    await userEvent.type(
      await screen.findByRole('searchbox', { name: 'Search your things' }),
      'rad',
    );

    await expect
      .poll(() => screen.getAllByRole('heading', { level: 3 }).length)
      .toBe(1);
    expect(screen.getByRole('heading', { name: 'Radio' })).toBeInstanceOf(
      HTMLElement,
    );
  });

  it('says so when nothing arrived yet', async () => {
    openPage([]);

    expect(
      await screen.findByRole('heading', { name: 'Nothing to look after yet' }),
    ).toBeInstanceOf(HTMLElement);
  });

  it('can be tried again when loading failed', async () => {
    openPage([bought('Lamp', 100)], 503);
    const again = await screen.findByRole('button', { name: 'Try again' });

    TestBed.inject(OrderRepositoryFake).refuse(undefined);
    await userEvent.click(again);

    expect(await screen.findByRole('heading', { name: 'Lamp' })).toBeInstanceOf(
      HTMLElement,
    );
  });

  function bought(name: string, daysAgo: number): Order {
    const [line] = orderMother.build().lines;
    return orderMother.build({
      id: `demo:${name}`,
      status: 'delivered',
      deliveryMode: 'parcel',
      expectedAt: new Date(Date.now() - daysAgo * DAY).toISOString(),
      lines: [{ ...line, listingName: name }],
    });
  }

  function openPage(orders: readonly Order[], refusal?: number) {
    TestBed.configureTestingModule({
      providers: [
        provideWarrantiesFakes({ orders }),
        provideMarket({ market: 'wheels', modules: ['orders/claims'] }),
        provideRouter([{ path: '**', children: [] }]),
      ],
    });
    TestBed.inject(OrderRepositoryFake).refuse(refusal);
    TestBed.createComponent(WarrantiesPage);
  }
});
