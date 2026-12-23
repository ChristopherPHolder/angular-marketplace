import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import {
  ApiClientFake,
  provideApiClientFake,
} from '@marketplace/core/api/testing';
import { provideMaintenanceFakes } from '@marketplace/fleet/maintenance/testing';
import { MaintenancePlanPage } from '../maintenance-plan-page/maintenance-plan-page';
import { MaintenancePlanRow } from '../read-maintenance-plan';

describe(MaintenancePlanPage, () => {
  it('shows every line', async () => {
    openPage();

    expect(
      await screen.findByRole('rowheader', { name: 'Van 1' }),
    ).toBeInstanceOf(HTMLElement);
    expect(
      await screen.findByRole('rowheader', { name: 'Box truck 2' }),
    ).toBeInstanceOf(HTMLElement);
  });

  it('finds a line by a word in it', async () => {
    openPage();
    await screen.findByRole('rowheader', { name: 'Van 1' });

    await userEvent.type(screen.getByRole('searchbox'), 'Box truck 2');

    await expect
      .poll(() => screen.queryByRole('rowheader', { name: 'Van 1' }))
      .toBeNull();
    expect(
      screen.getByRole('rowheader', { name: 'Box truck 2' }),
    ).toBeInstanceOf(HTMLElement);
  });

  it('sorts numbers by size', async () => {
    openPage();
    await userEvent.click(
      await screen.findByRole('button', { name: 'Kilometres' }),
    );

    await expect
      .poll(() =>
        screen
          .getAllByRole('rowheader')
          .map((cell) => cell.textContent?.trim()),
      )
      .toEqual(['Cargo bike 3', 'Van 1', 'Box truck 2']);
  });

  it('removes a line, and brings it back', async () => {
    const api = openPage();
    await userEvent.click(
      await screen.findByRole('button', { name: 'Remove Van 1' }),
    );

    await userEvent.click(
      await screen.findByRole('button', { name: 'Bring it back' }),
    );

    expect(
      await screen.findByRole('rowheader', { name: 'Van 1' }),
    ).toBeInstanceOf(HTMLElement);
    expect(api.writes).toHaveLength(2);
  });

  it('puts a line back when it can’t be removed', async () => {
    const api = openPage();
    api.fail('PUT', PATH, 503);

    await userEvent.click(
      await screen.findByRole('button', { name: 'Remove Van 1' }),
    );

    expect(
      await screen.findByText('We couldn’t keep that. Try it again.'),
    ).toBeInstanceOf(HTMLElement);
    expect(screen.getByRole('rowheader', { name: 'Van 1' })).toBeInstanceOf(
      HTMLElement,
    );
  });

  it('switches one on or off', async () => {
    const api = openPage();

    await userEvent.click(
      await screen.findByRole('switch', { name: 'Van 1: Booked' }),
    );

    await expect
      .poll(() => api.writes)
      .toMatchObject([
        { body: { rows: [{ id: 'row-1', booked: false }, {}, {}] } },
      ]);
  });

  const PATH = 'markets/wheels/settings/fleet/maintenance/maintenance-plan';
  const ROWS: readonly MaintenancePlanRow[] = [
    {
      id: 'row-1',
      vehicle: 'Van 1',
      work: 'Yearly inspection',
      due: '2027-01-12',
      kilometres: 84000,
      booked: true,
    },
    {
      id: 'row-2',
      vehicle: 'Box truck 2',
      work: 'Brake check',
      due: '2027-02-03',
      kilometres: 152000,
      booked: false,
    },
    {
      id: 'row-3',
      vehicle: 'Cargo bike 3',
      work: 'Chain and tyres',
      due: '2027-03-15',
      kilometres: 6200,
      booked: false,
    },
  ];

  function openPage(rows = ROWS) {
    TestBed.configureTestingModule({
      providers: [
        provideMaintenanceFakes(),
        provideApiClientFake(),
        provideRouter([]),
      ],
    });
    const api = TestBed.inject(ApiClientFake).onGet(PATH, { rows });
    TestBed.createComponent(MaintenancePlanPage);
    return api;
  }
});
