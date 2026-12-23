import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import {
  ApiClientFake,
  provideApiClientFake,
} from '@marketplace/core/api/testing';
import { provideDataRoomsFakes } from '@marketplace/documents/data-rooms/testing';
import { DataRoomsPage } from '../data-rooms-page/data-rooms-page';
import { DataRoomsRow } from '../read-data-rooms';

describe(DataRoomsPage, () => {
  it('shows every line', async () => {
    openPage();

    expect(
      await screen.findByRole('rowheader', { name: 'Sale of the warehouse' }),
    ).toBeInstanceOf(HTMLElement);
    expect(
      await screen.findByRole('rowheader', { name: 'Yearly audit' }),
    ).toBeInstanceOf(HTMLElement);
  });

  it('finds a line by a word in it', async () => {
    openPage();
    await screen.findByRole('rowheader', { name: 'Sale of the warehouse' });

    await userEvent.type(screen.getByRole('searchbox'), 'Yearly audit');

    await expect
      .poll(() =>
        screen.queryByRole('rowheader', { name: 'Sale of the warehouse' }),
      )
      .toBeNull();
    expect(
      screen.getByRole('rowheader', { name: 'Yearly audit' }),
    ).toBeInstanceOf(HTMLElement);
  });

  it('sorts numbers by size', async () => {
    openPage();
    await userEvent.click(
      await screen.findByRole('button', { name: 'Papers' }),
    );

    await expect
      .poll(() =>
        screen
          .getAllByRole('rowheader')
          .map((cell) => cell.textContent?.trim()),
      )
      .toEqual(['New partner', 'Sale of the warehouse', 'Yearly audit']);
  });

  it('removes a line, and brings it back', async () => {
    const api = openPage();
    await userEvent.click(
      await screen.findByRole('button', {
        name: 'Remove Sale of the warehouse',
      }),
    );

    await userEvent.click(
      await screen.findByRole('button', { name: 'Bring it back' }),
    );

    expect(
      await screen.findByRole('rowheader', { name: 'Sale of the warehouse' }),
    ).toBeInstanceOf(HTMLElement);
    expect(api.writes).toHaveLength(2);
  });

  it('puts a line back when it can’t be removed', async () => {
    const api = openPage();
    api.fail('PUT', PATH, 503);

    await userEvent.click(
      await screen.findByRole('button', {
        name: 'Remove Sale of the warehouse',
      }),
    );

    expect(
      await screen.findByText('We couldn’t keep that. Try it again.'),
    ).toBeInstanceOf(HTMLElement);
    expect(
      screen.getByRole('rowheader', { name: 'Sale of the warehouse' }),
    ).toBeInstanceOf(HTMLElement);
  });

  it('switches one on or off', async () => {
    const api = openPage();

    await userEvent.click(
      await screen.findByRole('switch', {
        name: 'Sale of the warehouse: Open',
      }),
    );

    await expect
      .poll(() => api.writes)
      .toMatchObject([
        { body: { rows: [{ id: 'row-1', open: false }, {}, {}] } },
      ]);
  });

  const PATH = 'markets/wheels/settings/documents/data-rooms/data-rooms';
  const ROWS: readonly DataRoomsRow[] = [
    {
      id: 'row-1',
      room: 'Sale of the warehouse',
      papers: 48,
      people: 6,
      closes: '2027-01-31',
      open: true,
    },
    {
      id: 'row-2',
      room: 'Yearly audit',
      papers: 132,
      people: 3,
      closes: '2027-03-15',
      open: true,
    },
    {
      id: 'row-3',
      room: 'New partner',
      papers: 17,
      people: 9,
      closes: '2026-11-30',
      open: false,
    },
  ];

  function openPage(rows = ROWS) {
    TestBed.configureTestingModule({
      providers: [
        provideDataRoomsFakes(),
        provideApiClientFake(),
        provideRouter([]),
      ],
    });
    const api = TestBed.inject(ApiClientFake).onGet(PATH, { rows });
    TestBed.createComponent(DataRoomsPage);
    return api;
  }
});
