import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { provideAgreedPricesFakes } from '@marketplace/business/agreed-prices/testing';
import {
  ApiClientFake,
  provideApiClientFake,
} from '@marketplace/core/api/testing';
import { AgreedPricesPage } from '../agreed-prices-page/agreed-prices-page';
import { AgreedPricesRow } from '../read-agreed-prices';

describe(AgreedPricesPage, () => {
  it('shows every line', async () => {
    openPage();

    expect(
      await screen.findByRole('rowheader', { name: 'Office chair, oak' }),
    ).toBeInstanceOf(HTMLElement);
    expect(
      await screen.findByRole('rowheader', {
        name: 'Printer paper, ten reams',
      }),
    ).toBeInstanceOf(HTMLElement);
  });

  it('finds a line by a word in it', async () => {
    openPage();
    await screen.findByRole('rowheader', { name: 'Office chair, oak' });

    await userEvent.type(
      screen.getByRole('searchbox'),
      'Printer paper, ten reams',
    );

    await expect
      .poll(() =>
        screen.queryByRole('rowheader', { name: 'Office chair, oak' }),
      )
      .toBeNull();
    expect(
      screen.getByRole('rowheader', { name: 'Printer paper, ten reams' }),
    ).toBeInstanceOf(HTMLElement);
  });

  it('sorts numbers by size', async () => {
    openPage();
    await userEvent.click(
      await screen.findByRole('button', { name: 'Your price' }),
    );

    await expect
      .poll(() =>
        screen
          .getAllByRole('rowheader')
          .map((cell) => cell.textContent?.trim()),
      )
      .toEqual([
        'Hand soap, five litres',
        'Printer paper, ten reams',
        'Office chair, oak',
      ]);
  });

  it('removes a line, and brings it back', async () => {
    const api = openPage();
    await userEvent.click(
      await screen.findByRole('button', { name: 'Remove Office chair, oak' }),
    );

    await userEvent.click(
      await screen.findByRole('button', { name: 'Bring it back' }),
    );

    expect(
      await screen.findByRole('rowheader', { name: 'Office chair, oak' }),
    ).toBeInstanceOf(HTMLElement);
    expect(api.writes).toHaveLength(2);
  });

  it('puts a line back when it can’t be removed', async () => {
    const api = openPage();
    api.fail('PUT', PATH, 503);

    await userEvent.click(
      await screen.findByRole('button', { name: 'Remove Office chair, oak' }),
    );

    expect(
      await screen.findByText('We couldn’t keep that. Try it again.'),
    ).toBeInstanceOf(HTMLElement);
    expect(
      screen.getByRole('rowheader', { name: 'Office chair, oak' }),
    ).toBeInstanceOf(HTMLElement);
  });

  const PATH = 'markets/wheels/settings/business/agreed-prices/agreed-prices';
  const ROWS: readonly AgreedPricesRow[] = [
    {
      id: 'row-1',
      article: 'Office chair, oak',
      price: 149,
      normalPrice: 189,
      validUntil: '2027-03-31',
    },
    {
      id: 'row-2',
      article: 'Printer paper, ten reams',
      price: 34,
      normalPrice: 42,
      validUntil: '2027-06-30',
    },
    {
      id: 'row-3',
      article: 'Hand soap, five litres',
      price: 12,
      normalPrice: 17,
      validUntil: '2026-12-31',
    },
  ];

  function openPage(rows = ROWS) {
    TestBed.configureTestingModule({
      providers: [
        provideAgreedPricesFakes(),
        provideApiClientFake(),
        provideRouter([]),
      ],
    });
    const api = TestBed.inject(ApiClientFake).onGet(PATH, { rows });
    TestBed.createComponent(AgreedPricesPage);
    return api;
  }
});
