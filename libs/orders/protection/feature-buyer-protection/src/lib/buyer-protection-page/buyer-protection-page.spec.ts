import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { provideMarket } from '@marketplace/core/configuration/testing';
import { provideSignedInUser } from '@marketplace/core/session/testing';
import {
  OrderRepositoryFake,
  orderMother,
} from '@marketplace/entities/order/testing';
import { provideProtectionFakes } from '@marketplace/orders/protection/testing';
import { BuyerProtectionPage } from './buyer-protection-page';

const order = orderMother.build({
  id: 'demo:1',
  status: 'shipped',
  total: { amount: 80, currency: 'EUR' },
});

describe(BuyerProtectionPage, () => {
  it('says how much of theirs waits with us', async () => {
    openPage();

    await screen.findByRole('heading', {
      name: 'Your money with us right now',
    });

    expect(screen.getAllByText('€80').length).toBeGreaterThan(0);
  });

  it('answers what we do when it came broken', async () => {
    openPage();

    await userEvent.click(
      await screen.findByRole('radio', { name: 'It came broken' }),
    );

    expect(
      await screen.findByText(
        'A repair, another one or your money. You choose.',
      ),
    ).toBeInstanceOf(HTMLElement);
    expect(
      screen.getByRole('link', { name: 'Report a problem' }),
    ).toBeInstanceOf(HTMLElement);
  });

  it('sends whoever changed their mind to the returns', async () => {
    openPage();

    await userEvent.click(
      await screen.findByRole('radio', { name: 'I don’t like it' }),
    );
    const link = await screen.findByRole('link', {
      name: 'Send something back',
    });

    await expect
      .poll(() => link.getAttribute('href'))
      .toContain('orders/returns');
  });

  it('still explains everything when the orders can’t be loaded', async () => {
    openPage(503);

    expect(
      await screen.findByRole('heading', { name: 'Where your money is' }),
    ).toBeInstanceOf(HTMLElement);
    expect(screen.queryByRole('button', { name: 'Try again' })).toBeNull();
  });

  function openPage(refusal?: number) {
    TestBed.configureTestingModule({
      providers: [
        provideProtectionFakes({ orders: [order] }),
        provideMarket({
          market: 'wheels',
          modules: ['orders/claims', 'orders/returns'],
        }),
        provideSignedInUser(),
        provideRouter([{ path: '**', children: [] }]),
      ],
    });
    TestBed.inject(OrderRepositoryFake).refuse(refusal);
    TestBed.createComponent(BuyerProtectionPage);
  }
});
