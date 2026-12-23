import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { provideDecisionTablesFakes } from '@marketplace/automation/decision-tables/testing';
import {
  ApiClientFake,
  provideApiClientFake,
} from '@marketplace/core/api/testing';
import { DecisionTablesPage } from '../decision-tables-page/decision-tables-page';
import { DecisionTablesRow } from '../read-decision-tables';

describe(DecisionTablesPage, () => {
  it('shows every line', async () => {
    openPage();

    expect(
      await screen.findByRole('rowheader', { name: 'Refunds' }),
    ).toBeInstanceOf(HTMLElement);
    expect(
      await screen.findByRole('rowheader', { name: 'Shipping' }),
    ).toBeInstanceOf(HTMLElement);
  });

  it('finds a line by a word in it', async () => {
    openPage();
    await screen.findByRole('rowheader', { name: 'Refunds' });

    await userEvent.type(screen.getByRole('searchbox'), 'Shipping');

    await expect
      .poll(() => screen.queryByRole('rowheader', { name: 'Refunds' }))
      .toBeNull();
    expect(screen.getByRole('rowheader', { name: 'Shipping' })).toBeInstanceOf(
      HTMLElement,
    );
  });

  it('sorts numbers by size', async () => {
    openPage();
    await userEvent.click(await screen.findByRole('button', { name: 'Rows' }));

    await expect
      .poll(() =>
        screen
          .getAllByRole('rowheader')
          .map((cell) => cell.textContent?.trim()),
      )
      .toEqual(['Trust', 'Refunds', 'Shipping']);
  });

  it('removes a line, and brings it back', async () => {
    const api = openPage();
    await userEvent.click(
      await screen.findByRole('button', { name: 'Remove Refunds' }),
    );

    await userEvent.click(
      await screen.findByRole('button', { name: 'Bring it back' }),
    );

    expect(
      await screen.findByRole('rowheader', { name: 'Refunds' }),
    ).toBeInstanceOf(HTMLElement);
    expect(api.writes).toHaveLength(2);
  });

  it('puts a line back when it can’t be removed', async () => {
    const api = openPage();
    api.fail('PUT', PATH, 503);

    await userEvent.click(
      await screen.findByRole('button', { name: 'Remove Refunds' }),
    );

    expect(
      await screen.findByText('We couldn’t keep that. Try it again.'),
    ).toBeInstanceOf(HTMLElement);
    expect(screen.getByRole('rowheader', { name: 'Refunds' })).toBeInstanceOf(
      HTMLElement,
    );
  });

  it('switches one on or off', async () => {
    const api = openPage();

    await userEvent.click(
      await screen.findByRole('switch', { name: 'Refunds: Active' }),
    );

    await expect
      .poll(() => api.writes)
      .toMatchObject([
        { body: { rows: [{ id: 'row-1', active: false }, {}, {}] } },
      ]);
  });

  const PATH =
    'markets/wheels/settings/automation/decision-tables/decision-tables';
  const ROWS: readonly DecisionTablesRow[] = [
    {
      id: 'row-1',
      name: 'Refunds',
      decides: 'Who may approve',
      rows: 6,
      active: true,
    },
    {
      id: 'row-2',
      name: 'Shipping',
      decides: 'Which carrier takes it',
      rows: 11,
      active: true,
    },
    {
      id: 'row-3',
      name: 'Trust',
      decides: 'When to ask for identity',
      rows: 4,
      active: false,
    },
  ];

  function openPage(rows = ROWS) {
    TestBed.configureTestingModule({
      providers: [
        provideDecisionTablesFakes(),
        provideApiClientFake(),
        provideRouter([]),
      ],
    });
    const api = TestBed.inject(ApiClientFake).onGet(PATH, { rows });
    TestBed.createComponent(DecisionTablesPage);
    return api;
  }
});
