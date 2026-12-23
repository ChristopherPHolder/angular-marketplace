import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import {
  ApiClientFake,
  provideApiClientFake,
} from '@marketplace/core/api/testing';
import { providePriceTagsFakes } from '@marketplace/stores/price-tags/testing';
import { PriceTagsPage } from '../price-tags-page/price-tags-page';
import { PriceTagsRow } from '../read-price-tags';

describe(PriceTagsPage, () => {
  it('shows every line', async () => {
    openPage();

    expect(
      await screen.findByRole('rowheader', { name: 'Harbour lamp' }),
    ).toBeInstanceOf(HTMLElement);
    expect(
      await screen.findByRole('rowheader', { name: 'Orrin workbench' }),
    ).toBeInstanceOf(HTMLElement);
  });

  it('finds a line by a word in it', async () => {
    openPage();
    await screen.findByRole('rowheader', { name: 'Harbour lamp' });

    await userEvent.type(screen.getByRole('searchbox'), 'Orrin workbench');

    await expect
      .poll(() => screen.queryByRole('rowheader', { name: 'Harbour lamp' }))
      .toBeNull();
    expect(
      screen.getByRole('rowheader', { name: 'Orrin workbench' }),
    ).toBeInstanceOf(HTMLElement);
  });

  it('sorts numbers by size', async () => {
    openPage();
    await userEvent.click(await screen.findByRole('button', { name: 'Price' }));

    await expect
      .poll(() =>
        screen
          .getAllByRole('rowheader')
          .map((cell) => cell.textContent?.trim()),
      )
      .toEqual(['Harbour lamp', 'Fennel field kit', 'Orrin workbench']);
  });

  it('removes a line, and brings it back', async () => {
    const api = openPage();
    await userEvent.click(
      await screen.findByRole('button', { name: 'Remove Harbour lamp' }),
    );

    await userEvent.click(
      await screen.findByRole('button', { name: 'Bring it back' }),
    );

    expect(
      await screen.findByRole('rowheader', { name: 'Harbour lamp' }),
    ).toBeInstanceOf(HTMLElement);
    expect(api.writes).toHaveLength(2);
  });

  it('puts a line back when it can’t be removed', async () => {
    const api = openPage();
    api.fail('PUT', PATH, 503);

    await userEvent.click(
      await screen.findByRole('button', { name: 'Remove Harbour lamp' }),
    );

    expect(
      await screen.findByText('We couldn’t keep that. Try it again.'),
    ).toBeInstanceOf(HTMLElement);
    expect(
      screen.getByRole('rowheader', { name: 'Harbour lamp' }),
    ).toBeInstanceOf(HTMLElement);
  });

  it('switches one on or off', async () => {
    const api = openPage();

    await userEvent.click(
      await screen.findByRole('switch', { name: 'Harbour lamp: Printed' }),
    );

    await expect
      .poll(() => api.writes)
      .toMatchObject([
        { body: { rows: [{ id: 'row-1', printed: true }, {}, {}] } },
      ]);
  });

  const PATH = 'markets/wheels/settings/stores/price-tags/price-tags';
  const ROWS: readonly PriceTagsRow[] = [
    {
      id: 'row-1',
      item: 'Harbour lamp',
      price: 49,
      unit: 'each',
      changed: '2026-12-18',
      printed: false,
    },
    {
      id: 'row-2',
      item: 'Orrin workbench',
      price: 320,
      unit: 'each',
      changed: '2026-12-01',
      printed: true,
    },
    {
      id: 'row-3',
      item: 'Fennel field kit',
      price: 89,
      unit: 'set',
      changed: '2026-12-21',
      printed: false,
    },
  ];

  function openPage(rows = ROWS) {
    TestBed.configureTestingModule({
      providers: [
        providePriceTagsFakes(),
        provideApiClientFake(),
        provideRouter([]),
      ],
    });
    const api = TestBed.inject(ApiClientFake).onGet(PATH, { rows });
    TestBed.createComponent(PriceTagsPage);
    return api;
  }
});
