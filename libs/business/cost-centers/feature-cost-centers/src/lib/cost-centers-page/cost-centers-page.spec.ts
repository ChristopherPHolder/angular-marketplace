import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { provideCostCentersFakes } from '@marketplace/business/cost-centers/testing';
import {
  ApiClientFake,
  provideApiClientFake,
} from '@marketplace/core/api/testing';
import { CostCentersPage } from '../cost-centers-page/cost-centers-page';
import { CostCentersRow } from '../read-cost-centers';

describe(CostCentersPage, () => {
  it('shows every line', async () => {
    openPage();

    expect(
      await screen.findByRole('rowheader', { name: 'Workshop' }),
    ).toBeInstanceOf(HTMLElement);
    expect(
      await screen.findByRole('rowheader', { name: 'Front counter' }),
    ).toBeInstanceOf(HTMLElement);
  });

  it('finds a line by a word in it', async () => {
    openPage();
    await screen.findByRole('rowheader', { name: 'Workshop' });

    await userEvent.type(screen.getByRole('searchbox'), 'Front counter');

    await expect
      .poll(() => screen.queryByRole('rowheader', { name: 'Workshop' }))
      .toBeNull();
    expect(
      screen.getByRole('rowheader', { name: 'Front counter' }),
    ).toBeInstanceOf(HTMLElement);
  });

  it('sorts numbers by size', async () => {
    openPage();
    await userEvent.click(
      await screen.findByRole('button', { name: 'Number' }),
    );

    await expect
      .poll(() =>
        screen
          .getAllByRole('rowheader')
          .map((cell) => cell.textContent?.trim()),
      )
      .toEqual(['Workshop', 'Front counter', 'Old warehouse']);
  });

  it('removes a line, and brings it back', async () => {
    const api = openPage();
    await userEvent.click(
      await screen.findByRole('button', { name: 'Remove Workshop' }),
    );

    await userEvent.click(
      await screen.findByRole('button', { name: 'Bring it back' }),
    );

    expect(
      await screen.findByRole('rowheader', { name: 'Workshop' }),
    ).toBeInstanceOf(HTMLElement);
    expect(api.writes).toHaveLength(2);
  });

  it('puts a line back when it can’t be removed', async () => {
    const api = openPage();
    api.fail('PUT', PATH, 503);

    await userEvent.click(
      await screen.findByRole('button', { name: 'Remove Workshop' }),
    );

    expect(
      await screen.findByText('We couldn’t keep that. Try it again.'),
    ).toBeInstanceOf(HTMLElement);
    expect(screen.getByRole('rowheader', { name: 'Workshop' })).toBeInstanceOf(
      HTMLElement,
    );
  });

  it('switches one on or off', async () => {
    const api = openPage();

    await userEvent.click(
      await screen.findByRole('switch', { name: 'Workshop: Active' }),
    );

    await expect
      .poll(() => api.writes)
      .toMatchObject([
        { body: { rows: [{ id: 'row-1', active: false }, {}, {}] } },
      ]);
  });

  const PATH = 'markets/wheels/settings/business/cost-centers/cost-centers';
  const ROWS: readonly CostCentersRow[] = [
    {
      id: 'row-1',
      costCenter: 'Workshop',
      number: 4100,
      owner: 'Ada Field',
      active: true,
    },
    {
      id: 'row-2',
      costCenter: 'Front counter',
      number: 4200,
      owner: 'Milo Brandt',
      active: true,
    },
    {
      id: 'row-3',
      costCenter: 'Old warehouse',
      number: 4900,
      owner: 'Noor Vale',
      active: false,
    },
  ];

  function openPage(rows = ROWS) {
    TestBed.configureTestingModule({
      providers: [
        provideCostCentersFakes(),
        provideApiClientFake(),
        provideRouter([]),
      ],
    });
    const api = TestBed.inject(ApiClientFake).onGet(PATH, { rows });
    TestBed.createComponent(CostCentersPage);
    return api;
  }
});
