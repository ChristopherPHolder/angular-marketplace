import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { provideCohortsFakes } from '@marketplace/analytics/cohorts/testing';
import {
  ApiClientFake,
  provideApiClientFake,
} from '@marketplace/core/api/testing';
import { CohortsPage } from '../cohorts-page/cohorts-page';
import { CohortsRow } from '../read-cohorts';

describe(CohortsPage, () => {
  it('shows every line', async () => {
    openPage();

    expect(
      await screen.findByRole('rowheader', { name: 'January' }),
    ).toBeInstanceOf(HTMLElement);
    expect(
      await screen.findByRole('rowheader', { name: 'December' }),
    ).toBeInstanceOf(HTMLElement);
  });

  it('finds a line by a word in it', async () => {
    openPage();
    await screen.findByRole('rowheader', { name: 'January' });

    await userEvent.type(screen.getByRole('searchbox'), 'December');

    await expect
      .poll(() => screen.queryByRole('rowheader', { name: 'January' }))
      .toBeNull();
    expect(screen.getByRole('rowheader', { name: 'December' })).toBeInstanceOf(
      HTMLElement,
    );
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
      .toEqual(['January', 'December']);
  });

  it('removes a line, and brings it back', async () => {
    const api = openPage();
    await userEvent.click(
      await screen.findByRole('button', { name: 'Remove January' }),
    );

    await userEvent.click(
      await screen.findByRole('button', { name: 'Bring it back' }),
    );

    expect(
      await screen.findByRole('rowheader', { name: 'January' }),
    ).toBeInstanceOf(HTMLElement);
    expect(api.writes).toHaveLength(2);
  });

  it('puts a line back when it can’t be removed', async () => {
    const api = openPage();
    api.fail('PUT', PATH, 503);

    await userEvent.click(
      await screen.findByRole('button', { name: 'Remove January' }),
    );

    expect(
      await screen.findByText('We couldn’t keep that. Try it again.'),
    ).toBeInstanceOf(HTMLElement);
    expect(screen.getByRole('rowheader', { name: 'January' })).toBeInstanceOf(
      HTMLElement,
    );
  });

  const PATH = 'markets/wheels/settings/analytics/cohorts/cohorts';
  const ROWS: readonly CohortsRow[] = [
    {
      id: 'row-1',
      joined: 'January',
      people: 2140,
      afterMonth: '38%',
      afterThreeMonths: '24%',
    },
    {
      id: 'row-2',
      joined: 'December',
      people: 3010,
      afterMonth: '31%',
      afterThreeMonths: '19%',
    },
  ];

  function openPage(rows = ROWS) {
    TestBed.configureTestingModule({
      providers: [
        provideCohortsFakes(),
        provideApiClientFake(),
        provideRouter([]),
      ],
    });
    const api = TestBed.inject(ApiClientFake).onGet(PATH, { rows });
    TestBed.createComponent(CohortsPage);
    return api;
  }
});
