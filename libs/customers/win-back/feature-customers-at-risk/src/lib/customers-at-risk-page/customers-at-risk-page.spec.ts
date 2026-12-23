import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import {
  ApiClientFake,
  provideApiClientFake,
} from '@marketplace/core/api/testing';
import { provideWinBackFakes } from '@marketplace/customers/win-back/testing';
import { CustomersAtRiskPage } from '../customers-at-risk-page/customers-at-risk-page';
import { CustomersAtRiskRow } from '../read-customers-at-risk';

describe(CustomersAtRiskPage, () => {
  it('shows every line', async () => {
    openPage();

    expect(
      await screen.findByRole('rowheader', { name: 'Ada Field' }),
    ).toBeInstanceOf(HTMLElement);
    expect(
      await screen.findByRole('rowheader', { name: 'Milo Brandt' }),
    ).toBeInstanceOf(HTMLElement);
  });

  it('finds a line by a word in it', async () => {
    openPage();
    await screen.findByRole('rowheader', { name: 'Ada Field' });

    await userEvent.type(screen.getByRole('searchbox'), 'Milo Brandt');

    await expect
      .poll(() => screen.queryByRole('rowheader', { name: 'Ada Field' }))
      .toBeNull();
    expect(
      screen.getByRole('rowheader', { name: 'Milo Brandt' }),
    ).toBeInstanceOf(HTMLElement);
  });

  it('sorts numbers by size', async () => {
    openPage();
    await userEvent.click(
      await screen.findByRole('button', { name: 'Orders' }),
    );

    await expect
      .poll(() =>
        screen
          .getAllByRole('rowheader')
          .map((cell) => cell.textContent?.trim()),
      )
      .toEqual(['Milo Brandt', 'Ada Field', 'Noor Vale']);
  });

  it('removes a line, and brings it back', async () => {
    const api = openPage();
    await userEvent.click(
      await screen.findByRole('button', { name: 'Remove Ada Field' }),
    );

    await userEvent.click(
      await screen.findByRole('button', { name: 'Bring it back' }),
    );

    expect(
      await screen.findByRole('rowheader', { name: 'Ada Field' }),
    ).toBeInstanceOf(HTMLElement);
    expect(api.writes).toHaveLength(2);
  });

  it('puts a line back when it can’t be removed', async () => {
    const api = openPage();
    api.fail('PUT', PATH, 503);

    await userEvent.click(
      await screen.findByRole('button', { name: 'Remove Ada Field' }),
    );

    expect(
      await screen.findByText('We couldn’t keep that. Try it again.'),
    ).toBeInstanceOf(HTMLElement);
    expect(screen.getByRole('rowheader', { name: 'Ada Field' })).toBeInstanceOf(
      HTMLElement,
    );
  });

  it('switches one on or off', async () => {
    const api = openPage();

    await userEvent.click(
      await screen.findByRole('switch', { name: 'Ada Field: Contacted' }),
    );

    await expect
      .poll(() => api.writes)
      .toMatchObject([
        { body: { rows: [{ id: 'row-1', contacted: true }, {}, {}] } },
      ]);
  });

  const PATH = 'markets/wheels/settings/customers/win-back/customers-at-risk';
  const ROWS: readonly CustomersAtRiskRow[] = [
    {
      id: 'row-1',
      customer: 'Ada Field',
      lastOrder: '2026-07-02',
      orders: 14,
      value: 2310,
      contacted: false,
    },
    {
      id: 'row-2',
      customer: 'Milo Brandt',
      lastOrder: '2026-06-18',
      orders: 9,
      value: 870,
      contacted: true,
    },
    {
      id: 'row-3',
      customer: 'Noor Vale',
      lastOrder: '2026-05-29',
      orders: 22,
      value: 4090,
      contacted: false,
    },
  ];

  function openPage(rows = ROWS) {
    TestBed.configureTestingModule({
      providers: [
        provideWinBackFakes(),
        provideApiClientFake(),
        provideRouter([]),
      ],
    });
    const api = TestBed.inject(ApiClientFake).onGet(PATH, { rows });
    TestBed.createComponent(CustomersAtRiskPage);
    return api;
  }
});
