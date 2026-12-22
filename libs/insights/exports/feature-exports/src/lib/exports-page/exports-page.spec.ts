import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import {
  ApiClientFake,
  provideApiClientFake,
} from '@marketplace/core/api/testing';
import { provideExportsFakes } from '@marketplace/insights/exports/testing';
import { ExportsPage } from '../exports-page/exports-page';
import { ExportsRow } from '../read-exports';

describe(ExportsPage, () => {
  it('shows every line', async () => {
    openPage();

    expect(
      await screen.findByRole('rowheader', { name: 'sales-march.csv' }),
    ).toBeInstanceOf(HTMLElement);
    expect(
      await screen.findByRole('rowheader', { name: 'views-winter.csv' }),
    ).toBeInstanceOf(HTMLElement);
  });

  it('finds a line by a word in it', async () => {
    openPage();
    await screen.findByRole('rowheader', { name: 'sales-march.csv' });

    await userEvent.type(screen.getByRole('searchbox'), 'views-winter.csv');

    await expect
      .poll(() => screen.queryByRole('rowheader', { name: 'sales-march.csv' }))
      .toBeNull();
    expect(
      screen.getByRole('rowheader', { name: 'views-winter.csv' }),
    ).toBeInstanceOf(HTMLElement);
  });

  it('sorts numbers by size', async () => {
    openPage();
    await userEvent.click(await screen.findByRole('button', { name: 'Rows' }));

    await expect
      .poll(() =>
        screen
          .getAllByRole('rowheader')
          .map((cell) => cell.textContent?.trim()),
      )
      .toEqual(['sales-march.csv', 'views-winter.csv']);
  });

  it('removes a line, and brings it back', async () => {
    const api = openPage();
    await userEvent.click(
      await screen.findByRole('button', { name: 'Remove sales-march.csv' }),
    );

    await userEvent.click(
      await screen.findByRole('button', { name: 'Bring it back' }),
    );

    expect(
      await screen.findByRole('rowheader', { name: 'sales-march.csv' }),
    ).toBeInstanceOf(HTMLElement);
    expect(api.writes).toHaveLength(2);
  });

  it('puts a line back when it can’t be removed', async () => {
    const api = openPage();
    api.fail('PUT', PATH, 503);

    await userEvent.click(
      await screen.findByRole('button', { name: 'Remove sales-march.csv' }),
    );

    expect(
      await screen.findByText('We couldn’t keep that. Try it again.'),
    ).toBeInstanceOf(HTMLElement);
    expect(
      screen.getByRole('rowheader', { name: 'sales-march.csv' }),
    ).toBeInstanceOf(HTMLElement);
  });

  const PATH = 'markets/wheels/settings/insights/exports/exports';
  const ROWS: readonly ExportsRow[] = [
    {
      id: 'row-1',
      file: 'sales-march.csv',
      made: '2026-03-08',
      rows: 412,
      size: '88 kB',
    },
    {
      id: 'row-2',
      file: 'views-winter.csv',
      made: '2026-03-01',
      rows: 9120,
      size: '1.2 MB',
    },
  ];

  function openPage(rows = ROWS) {
    TestBed.configureTestingModule({
      providers: [
        provideExportsFakes(),
        provideApiClientFake(),
        provideRouter([]),
      ],
    });
    const api = TestBed.inject(ApiClientFake).onGet(PATH, { rows });
    TestBed.createComponent(ExportsPage);
    return api;
  }
});
