import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import {
  ApiClientFake,
  provideApiClientFake,
} from '@marketplace/core/api/testing';
import { provideTimeWindowsFakes } from '@marketplace/fleet/time-windows/testing';
import { TimeWindowsRow } from '../read-time-windows';
import { TimeWindowsPage } from '../time-windows-page/time-windows-page';

describe(TimeWindowsPage, () => {
  it('shows every line', async () => {
    openPage();

    expect(
      await screen.findByRole('rowheader', { name: 'Monday' }),
    ).toBeInstanceOf(HTMLElement);
    expect(
      await screen.findByRole('rowheader', { name: 'Wednesday' }),
    ).toBeInstanceOf(HTMLElement);
  });

  it('finds a line by a word in it', async () => {
    openPage();
    await screen.findByRole('rowheader', { name: 'Monday' });

    await userEvent.type(screen.getByRole('searchbox'), 'Wednesday');

    await expect
      .poll(() => screen.queryByRole('rowheader', { name: 'Monday' }))
      .toBeNull();
    expect(screen.getByRole('rowheader', { name: 'Wednesday' })).toBeInstanceOf(
      HTMLElement,
    );
  });

  it('sorts numbers by size', async () => {
    openPage();
    await userEvent.click(
      await screen.findByRole('button', { name: 'Deliveries' }),
    );

    await expect
      .poll(() =>
        screen
          .getAllByRole('rowheader')
          .map((cell) => cell.textContent?.trim()),
      )
      .toEqual(['Saturday', 'Wednesday', 'Monday']);
  });

  it('removes a line, and brings it back', async () => {
    const api = openPage();
    await userEvent.click(
      await screen.findByRole('button', { name: 'Remove Monday' }),
    );

    await userEvent.click(
      await screen.findByRole('button', { name: 'Bring it back' }),
    );

    expect(
      await screen.findByRole('rowheader', { name: 'Monday' }),
    ).toBeInstanceOf(HTMLElement);
    expect(api.writes).toHaveLength(2);
  });

  it('puts a line back when it can’t be removed', async () => {
    const api = openPage();
    api.fail('PUT', PATH, 503);

    await userEvent.click(
      await screen.findByRole('button', { name: 'Remove Monday' }),
    );

    expect(
      await screen.findByText('We couldn’t keep that. Try it again.'),
    ).toBeInstanceOf(HTMLElement);
    expect(screen.getByRole('rowheader', { name: 'Monday' })).toBeInstanceOf(
      HTMLElement,
    );
  });

  it('switches one on or off', async () => {
    const api = openPage();

    await userEvent.click(
      await screen.findByRole('switch', { name: 'Monday: Open' }),
    );

    await expect
      .poll(() => api.writes)
      .toMatchObject([
        { body: { rows: [{ id: 'row-1', open: false }, {}, {}] } },
      ]);
  });

  const PATH = 'markets/wheels/settings/fleet/time-windows/time-windows';
  const ROWS: readonly TimeWindowsRow[] = [
    {
      id: 'row-1',
      day: 'Monday',
      from: '08:00',
      until: '12:00',
      deliveries: 14,
      open: true,
    },
    {
      id: 'row-2',
      day: 'Wednesday',
      from: '13:00',
      until: '17:00',
      deliveries: 12,
      open: true,
    },
    {
      id: 'row-3',
      day: 'Saturday',
      from: '09:00',
      until: '13:00',
      deliveries: 6,
      open: false,
    },
  ];

  function openPage(rows = ROWS) {
    TestBed.configureTestingModule({
      providers: [
        provideTimeWindowsFakes(),
        provideApiClientFake(),
        provideRouter([]),
      ],
    });
    const api = TestBed.inject(ApiClientFake).onGet(PATH, { rows });
    TestBed.createComponent(TimeWindowsPage);
    return api;
  }
});
