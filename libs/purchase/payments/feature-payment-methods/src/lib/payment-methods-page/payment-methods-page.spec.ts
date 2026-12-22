import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import {
  ApiClientFake,
  provideApiClientFake,
} from '@marketplace/core/api/testing';
import { providePaymentsFakes } from '@marketplace/purchase/payments/testing';
import { PaymentMethodsPage } from '../payment-methods-page/payment-methods-page';
import { PaymentMethodsRow } from '../read-payment-methods';

describe(PaymentMethodsPage, () => {
  it('shows every line', async () => {
    openPage();

    expect(
      await screen.findByRole('rowheader', { name: 'Family card' }),
    ).toBeInstanceOf(HTMLElement);
    expect(
      await screen.findByRole('rowheader', { name: 'Company card' }),
    ).toBeInstanceOf(HTMLElement);
  });

  it('finds a line by a word in it', async () => {
    openPage();
    await screen.findByRole('rowheader', { name: 'Family card' });

    await userEvent.type(screen.getByRole('searchbox'), 'Company card');

    await expect
      .poll(() => screen.queryByRole('rowheader', { name: 'Family card' }))
      .toBeNull();
    expect(
      screen.getByRole('rowheader', { name: 'Company card' }),
    ).toBeInstanceOf(HTMLElement);
  });

  it('removes a line, and brings it back', async () => {
    const api = openPage();
    await userEvent.click(
      await screen.findByRole('button', { name: 'Remove Family card' }),
    );

    await userEvent.click(
      await screen.findByRole('button', { name: 'Bring it back' }),
    );

    expect(
      await screen.findByRole('rowheader', { name: 'Family card' }),
    ).toBeInstanceOf(HTMLElement);
    expect(api.writes).toHaveLength(2);
  });

  it('puts a line back when it can’t be removed', async () => {
    const api = openPage();
    api.fail('PUT', PATH, 503);

    await userEvent.click(
      await screen.findByRole('button', { name: 'Remove Family card' }),
    );

    expect(
      await screen.findByText('We couldn’t keep that. Try it again.'),
    ).toBeInstanceOf(HTMLElement);
    expect(
      screen.getByRole('rowheader', { name: 'Family card' }),
    ).toBeInstanceOf(HTMLElement);
  });

  it('switches one on or off', async () => {
    const api = openPage();

    await userEvent.click(
      await screen.findByRole('switch', { name: 'Family card: Used first' }),
    );

    await expect
      .poll(() => api.writes)
      .toMatchObject([
        { body: { rows: [{ id: 'row-1', usedFirst: false }, {}, {}] } },
      ]);
  });

  const PATH = 'markets/wheels/settings/purchase/payments/payment-methods';
  const ROWS: readonly PaymentMethodsRow[] = [
    {
      id: 'row-1',
      name: 'Family card',
      ends: '4421',
      expires: '08/28',
      usedFirst: true,
    },
    {
      id: 'row-2',
      name: 'Company card',
      ends: '9034',
      expires: '01/27',
      usedFirst: false,
    },
    {
      id: 'row-3',
      name: 'Orrin Bank account',
      ends: '7712',
      expires: '–',
      usedFirst: false,
    },
  ];

  function openPage(rows = ROWS) {
    TestBed.configureTestingModule({
      providers: [
        providePaymentsFakes(),
        provideApiClientFake(),
        provideRouter([]),
      ],
    });
    const api = TestBed.inject(ApiClientFake).onGet(PATH, { rows });
    TestBed.createComponent(PaymentMethodsPage);
    return api;
  }
});
