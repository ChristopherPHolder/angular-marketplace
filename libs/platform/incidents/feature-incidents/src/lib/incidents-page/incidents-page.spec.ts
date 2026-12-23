import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import {
  ApiClientFake,
  provideApiClientFake,
} from '@marketplace/core/api/testing';
import { provideIncidentsFakes } from '@marketplace/platform/incidents/testing';
import { IncidentsPage } from '../incidents-page/incidents-page';
import { IncidentsRow } from '../read-incidents';

describe(IncidentsPage, () => {
  it('shows every line', async () => {
    openPage();

    expect(
      await screen.findByRole('rowheader', { name: 'Pictures load slowly' }),
    ).toBeInstanceOf(HTMLElement);
    expect(
      await screen.findByRole('rowheader', { name: 'Search answered late' }),
    ).toBeInstanceOf(HTMLElement);
  });

  it('finds a line by a word in it', async () => {
    openPage();
    await screen.findByRole('rowheader', { name: 'Pictures load slowly' });

    await userEvent.type(screen.getByRole('searchbox'), 'Search answered late');

    await expect
      .poll(() =>
        screen.queryByRole('rowheader', { name: 'Pictures load slowly' }),
      )
      .toBeNull();
    expect(
      screen.getByRole('rowheader', { name: 'Search answered late' }),
    ).toBeInstanceOf(HTMLElement);
  });

  it('sorts numbers by size', async () => {
    openPage();
    await userEvent.click(await screen.findByRole('button', { name: 'Hit' }));

    await expect
      .poll(() =>
        screen
          .getAllByRole('rowheader')
          .map((cell) => cell.textContent?.trim()),
      )
      .toEqual(['Pictures load slowly', 'Search answered late']);
  });

  it('removes a line, and brings it back', async () => {
    const api = openPage();
    await userEvent.click(
      await screen.findByRole('button', {
        name: 'Remove Pictures load slowly',
      }),
    );

    await userEvent.click(
      await screen.findByRole('button', { name: 'Bring it back' }),
    );

    expect(
      await screen.findByRole('rowheader', { name: 'Pictures load slowly' }),
    ).toBeInstanceOf(HTMLElement);
    expect(api.writes).toHaveLength(2);
  });

  it('puts a line back when it can’t be removed', async () => {
    const api = openPage();
    api.fail('PUT', PATH, 503);

    await userEvent.click(
      await screen.findByRole('button', {
        name: 'Remove Pictures load slowly',
      }),
    );

    expect(
      await screen.findByText('We couldn’t keep that. Try it again.'),
    ).toBeInstanceOf(HTMLElement);
    expect(
      screen.getByRole('rowheader', { name: 'Pictures load slowly' }),
    ).toBeInstanceOf(HTMLElement);
  });

  const PATH = 'markets/wheels/settings/platform/incidents/incidents';
  const ROWS: readonly IncidentsRow[] = [
    {
      id: 'row-1',
      what: 'Pictures load slowly',
      since: '2026-03-09',
      hit: 3,
      state: 'Working on it',
    },
    {
      id: 'row-2',
      what: 'Search answered late',
      since: '2026-02-22',
      hit: 12,
      state: 'Solved',
    },
  ];

  function openPage(rows = ROWS) {
    TestBed.configureTestingModule({
      providers: [
        provideIncidentsFakes(),
        provideApiClientFake(),
        provideRouter([]),
      ],
    });
    const api = TestBed.inject(ApiClientFake).onGet(PATH, { rows });
    TestBed.createComponent(IncidentsPage);
    return api;
  }
});
