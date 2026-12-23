import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import {
  ApiClientFake,
  provideApiClientFake,
} from '@marketplace/core/api/testing';
import { provideExperimentsFakes } from '@marketplace/studio/experiments/testing';
import { ExperimentsPage } from '../experiments-page/experiments-page';
import { ExperimentsRow } from '../read-experiments';

describe(ExperimentsPage, () => {
  it('shows every line', async () => {
    openPage();

    expect(
      await screen.findByRole('rowheader', {
        name: 'Larger pictures in search',
      }),
    ).toBeInstanceOf(HTMLElement);
    expect(
      await screen.findByRole('rowheader', { name: 'Price below the title' }),
    ).toBeInstanceOf(HTMLElement);
  });

  it('finds a line by a word in it', async () => {
    openPage();
    await screen.findByRole('rowheader', { name: 'Larger pictures in search' });

    await userEvent.type(
      screen.getByRole('searchbox'),
      'Price below the title',
    );

    await expect
      .poll(() =>
        screen.queryByRole('rowheader', { name: 'Larger pictures in search' }),
      )
      .toBeNull();
    expect(
      screen.getByRole('rowheader', { name: 'Price below the title' }),
    ).toBeInstanceOf(HTMLElement);
  });

  it('sorts numbers by size', async () => {
    openPage();
    await userEvent.click(
      await screen.findByRole('button', { name: 'People' }),
    );

    await expect
      .poll(() =>
        screen
          .getAllByRole('rowheader')
          .map((cell) => cell.textContent?.trim()),
      )
      .toEqual(['Price below the title', 'Larger pictures in search']);
  });

  it('removes a line, and brings it back', async () => {
    const api = openPage();
    await userEvent.click(
      await screen.findByRole('button', {
        name: 'Remove Larger pictures in search',
      }),
    );

    await userEvent.click(
      await screen.findByRole('button', { name: 'Bring it back' }),
    );

    expect(
      await screen.findByRole('rowheader', {
        name: 'Larger pictures in search',
      }),
    ).toBeInstanceOf(HTMLElement);
    expect(api.writes).toHaveLength(2);
  });

  it('puts a line back when it can’t be removed', async () => {
    const api = openPage();
    api.fail('PUT', PATH, 503);

    await userEvent.click(
      await screen.findByRole('button', {
        name: 'Remove Larger pictures in search',
      }),
    );

    expect(
      await screen.findByText('We couldn’t keep that. Try it again.'),
    ).toBeInstanceOf(HTMLElement);
    expect(
      screen.getByRole('rowheader', { name: 'Larger pictures in search' }),
    ).toBeInstanceOf(HTMLElement);
  });

  const PATH = 'markets/wheels/settings/studio/experiments/experiments';
  const ROWS: readonly ExperimentsRow[] = [
    {
      id: 'row-1',
      experiment: 'Larger pictures in search',
      since: '2026-02-20',
      people: 18400,
      ahead: 'Larger, by 3.1%',
    },
    {
      id: 'row-2',
      experiment: 'Price below the title',
      since: '2026-03-02',
      people: 6200,
      ahead: 'Too early to say',
    },
  ];

  function openPage(rows = ROWS) {
    TestBed.configureTestingModule({
      providers: [
        provideExperimentsFakes(),
        provideApiClientFake(),
        provideRouter([]),
      ],
    });
    const api = TestBed.inject(ApiClientFake).onGet(PATH, { rows });
    TestBed.createComponent(ExperimentsPage);
    return api;
  }
});
