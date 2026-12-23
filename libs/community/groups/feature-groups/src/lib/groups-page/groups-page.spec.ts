import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { provideGroupsFakes } from '@marketplace/community/groups/testing';
import {
  ApiClientFake,
  provideApiClientFake,
} from '@marketplace/core/api/testing';
import { GroupsPage } from '../groups-page/groups-page';
import { GroupsRow } from '../read-groups';

describe(GroupsPage, () => {
  it('shows every line', async () => {
    openPage();

    expect(
      await screen.findByRole('rowheader', { name: 'Old boats, young hands' }),
    ).toBeInstanceOf(HTMLElement);
    expect(
      await screen.findByRole('rowheader', { name: 'First bikes' }),
    ).toBeInstanceOf(HTMLElement);
  });

  it('finds a line by a word in it', async () => {
    openPage();
    await screen.findByRole('rowheader', { name: 'Old boats, young hands' });

    await userEvent.type(screen.getByRole('searchbox'), 'First bikes');

    await expect
      .poll(() =>
        screen.queryByRole('rowheader', { name: 'Old boats, young hands' }),
      )
      .toBeNull();
    expect(
      screen.getByRole('rowheader', { name: 'First bikes' }),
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
      .toEqual(['Old boats, young hands', 'First bikes', 'Sunday bakers']);
  });

  it('says so when there is nothing', async () => {
    openPage([]);

    expect(await screen.findByText('Nothing here yet')).toBeInstanceOf(
      HTMLElement,
    );
  });

  const PATH = 'markets/wheels/settings/community/groups/groups';
  const ROWS: readonly GroupsRow[] = [
    {
      id: 'row-1',
      group: 'Old boats, young hands',
      about: 'Repairing wooden boats',
      people: 412,
      place: 'Harbour Street',
    },
    {
      id: 'row-2',
      group: 'First bikes',
      about: 'Children learning to ride',
      people: 1280,
      place: 'Everywhere',
    },
    {
      id: 'row-3',
      group: 'Sunday bakers',
      about: 'Bread, slowly',
      people: 3900,
      place: 'Everywhere',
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
    TestBed.createComponent(GroupsPage);
    return api;
  }
});
