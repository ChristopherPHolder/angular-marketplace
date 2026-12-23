import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import {
  ApiClientFake,
  provideApiClientFake,
} from '@marketplace/core/api/testing';
import { provideGroupsFakes } from '@marketplace/learning/groups/testing';
import { LearningGroupsPage } from '../learning-groups-page/learning-groups-page';
import { LearningGroupsRow } from '../read-learning-groups';

describe(LearningGroupsPage, () => {
  it('shows every line', async () => {
    openPage();

    expect(
      await screen.findByRole('rowheader', { name: 'New sellers' }),
    ).toBeInstanceOf(HTMLElement);
    expect(
      await screen.findByRole('rowheader', { name: 'Warehouse' }),
    ).toBeInstanceOf(HTMLElement);
  });

  it('finds a line by a word in it', async () => {
    openPage();
    await screen.findByRole('rowheader', { name: 'New sellers' });

    await userEvent.type(screen.getByRole('searchbox'), 'Warehouse');

    await expect
      .poll(() => screen.queryByRole('rowheader', { name: 'New sellers' }))
      .toBeNull();
    expect(screen.getByRole('rowheader', { name: 'Warehouse' })).toBeInstanceOf(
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
      .toEqual(['Warehouse', 'New sellers', 'Support']);
  });

  it('removes a line, and brings it back', async () => {
    const api = openPage();
    await userEvent.click(
      await screen.findByRole('button', { name: 'Remove New sellers' }),
    );

    await userEvent.click(
      await screen.findByRole('button', { name: 'Bring it back' }),
    );

    expect(
      await screen.findByRole('rowheader', { name: 'New sellers' }),
    ).toBeInstanceOf(HTMLElement);
    expect(api.writes).toHaveLength(2);
  });

  it('puts a line back when it can’t be removed', async () => {
    const api = openPage();
    api.fail('PUT', PATH, 503);

    await userEvent.click(
      await screen.findByRole('button', { name: 'Remove New sellers' }),
    );

    expect(
      await screen.findByText('We couldn’t keep that. Try it again.'),
    ).toBeInstanceOf(HTMLElement);
    expect(
      screen.getByRole('rowheader', { name: 'New sellers' }),
    ).toBeInstanceOf(HTMLElement);
  });

  const PATH = 'markets/wheels/settings/learning/groups/learning-groups';
  const ROWS: readonly LearningGroupsRow[] = [
    {
      id: 'row-1',
      group: 'New sellers',
      people: 14,
      courses: 3,
      due: '2027-02-01',
    },
    {
      id: 'row-2',
      group: 'Warehouse',
      people: 9,
      courses: 2,
      due: '2027-01-15',
    },
    {
      id: 'row-3',
      group: 'Support',
      people: 22,
      courses: 5,
      due: '2027-03-31',
    },
  ];

  function openPage(rows = ROWS) {
    TestBed.configureTestingModule({
      providers: [
        provideGroupsFakes(),
        provideApiClientFake(),
        provideRouter([]),
      ],
    });
    const api = TestBed.inject(ApiClientFake).onGet(PATH, { rows });
    TestBed.createComponent(LearningGroupsPage);
    return api;
  }
});
