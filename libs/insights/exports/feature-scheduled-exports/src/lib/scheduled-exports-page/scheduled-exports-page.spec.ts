import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import {
  ApiClientFake,
  provideApiClientFake,
} from '@marketplace/core/api/testing';
import { provideExportsFakes } from '@marketplace/insights/exports/testing';
import { ScheduledExportsRow } from '../read-scheduled-exports';
import { ScheduledExportsPage } from '../scheduled-exports-page/scheduled-exports-page';

describe(ScheduledExportsPage, () => {
  it('shows every line', async () => {
    openPage();

    expect(
      await screen.findByRole('rowheader', { name: 'Monthly sales' }),
    ).toBeInstanceOf(HTMLElement);
    expect(
      await screen.findByRole('rowheader', { name: 'Weekly views' }),
    ).toBeInstanceOf(HTMLElement);
  });

  it('finds a line by a word in it', async () => {
    openPage();
    await screen.findByRole('rowheader', { name: 'Monthly sales' });

    await userEvent.type(screen.getByRole('searchbox'), 'Weekly views');

    await expect
      .poll(() => screen.queryByRole('rowheader', { name: 'Monthly sales' }))
      .toBeNull();
    expect(
      screen.getByRole('rowheader', { name: 'Weekly views' }),
    ).toBeInstanceOf(HTMLElement);
  });

  it('removes a line, and brings it back', async () => {
    const api = openPage();
    await userEvent.click(
      await screen.findByRole('button', { name: 'Remove Monthly sales' }),
    );

    await userEvent.click(
      await screen.findByRole('button', { name: 'Bring it back' }),
    );

    expect(
      await screen.findByRole('rowheader', { name: 'Monthly sales' }),
    ).toBeInstanceOf(HTMLElement);
    expect(api.writes).toHaveLength(2);
  });

  it('puts a line back when it can’t be removed', async () => {
    const api = openPage();
    api.fail('PUT', PATH, 503);

    await userEvent.click(
      await screen.findByRole('button', { name: 'Remove Monthly sales' }),
    );

    expect(
      await screen.findByText('We couldn’t keep that. Try it again.'),
    ).toBeInstanceOf(HTMLElement);
    expect(
      screen.getByRole('rowheader', { name: 'Monthly sales' }),
    ).toBeInstanceOf(HTMLElement);
  });

  const PATH = 'markets/wheels/settings/insights/exports/scheduled-exports';
  const ROWS: readonly ScheduledExportsRow[] = [
    {
      id: 'row-1',
      name: 'Monthly sales',
      every: 'Month',
      next: '2026-04-01',
      goes: 'books@harbour.example',
    },
    {
      id: 'row-2',
      name: 'Weekly views',
      every: 'Week',
      next: '2026-03-16',
      goes: 'team@harbour.example',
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
    TestBed.createComponent(ScheduledExportsPage);
    return api;
  }
});
