import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import {
  ApiClientFake,
  provideApiClientFake,
} from '@marketplace/core/api/testing';
import { provideStocktakingFakes } from '@marketplace/warehouse/stocktaking/testing';
import { CountDifferencesPage } from '../count-differences-page/count-differences-page';
import { CountDifferencesRow } from '../read-count-differences';

describe(CountDifferencesPage, () => {
  it('shows every line', async () => {
    openPage();

    expect(
      await screen.findByRole('rowheader', { name: 'A-01-1' }),
    ).toBeInstanceOf(HTMLElement);
    expect(
      await screen.findByRole('rowheader', { name: 'B-02-1' }),
    ).toBeInstanceOf(HTMLElement);
  });

  it('finds a line by a word in it', async () => {
    openPage();
    await screen.findByRole('rowheader', { name: 'A-01-1' });

    await userEvent.type(screen.getByRole('searchbox'), 'B-02-1');

    await expect
      .poll(() => screen.queryByRole('rowheader', { name: 'A-01-1' }))
      .toBeNull();
    expect(screen.getByRole('rowheader', { name: 'B-02-1' })).toBeInstanceOf(
      HTMLElement,
    );
  });

  it('sorts numbers by size', async () => {
    openPage();
    await userEvent.click(
      await screen.findByRole('button', { name: 'Expected' }),
    );

    await expect
      .poll(() =>
        screen
          .getAllByRole('rowheader')
          .map((cell) => cell.textContent?.trim()),
      )
      .toEqual(['B-02-1', 'A-01-1', 'C-03-3']);
  });

  it('removes a line, and brings it back', async () => {
    const api = openPage();
    await userEvent.click(
      await screen.findByRole('button', { name: 'Remove A-01-1' }),
    );

    await userEvent.click(
      await screen.findByRole('button', { name: 'Bring it back' }),
    );

    expect(
      await screen.findByRole('rowheader', { name: 'A-01-1' }),
    ).toBeInstanceOf(HTMLElement);
    expect(api.writes).toHaveLength(2);
  });

  it('puts a line back when it can’t be removed', async () => {
    const api = openPage();
    api.fail('PUT', PATH, 503);

    await userEvent.click(
      await screen.findByRole('button', { name: 'Remove A-01-1' }),
    );

    expect(
      await screen.findByText('We couldn’t keep that. Try it again.'),
    ).toBeInstanceOf(HTMLElement);
    expect(screen.getByRole('rowheader', { name: 'A-01-1' })).toBeInstanceOf(
      HTMLElement,
    );
  });

  it('switches one on or off', async () => {
    const api = openPage();

    await userEvent.click(
      await screen.findByRole('switch', { name: 'A-01-1: Checked' }),
    );

    await expect
      .poll(() => api.writes)
      .toMatchObject([
        { body: { rows: [{ id: 'row-1', checked: true }, {}, {}] } },
      ]);
  });

  const PATH =
    'markets/wheels/settings/warehouse/stocktaking/count-differences';
  const ROWS: readonly CountDifferencesRow[] = [
    {
      id: 'row-1',
      place: 'A-01-1',
      item: 'Comet 3',
      expected: 24,
      counted: 22,
      checked: false,
    },
    {
      id: 'row-2',
      place: 'B-02-1',
      item: 'Harbour lamp',
      expected: 12,
      counted: 13,
      checked: true,
    },
    {
      id: 'row-3',
      place: 'C-03-3',
      item: 'Fennel field kit',
      expected: 40,
      counted: 36,
      checked: false,
    },
  ];

  function openPage(rows = ROWS) {
    TestBed.configureTestingModule({
      providers: [
        provideStocktakingFakes(),
        provideApiClientFake(),
        provideRouter([]),
      ],
    });
    const api = TestBed.inject(ApiClientFake).onGet(PATH, { rows });
    TestBed.createComponent(CountDifferencesPage);
    return api;
  }
});
