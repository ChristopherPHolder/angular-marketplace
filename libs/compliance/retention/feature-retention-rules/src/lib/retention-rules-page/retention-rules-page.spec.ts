import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { provideRetentionFakes } from '@marketplace/compliance/retention/testing';
import {
  ApiClientFake,
  provideApiClientFake,
} from '@marketplace/core/api/testing';
import { RetentionRulesRow } from '../read-retention-rules';
import { RetentionRulesPage } from '../retention-rules-page/retention-rules-page';

describe(RetentionRulesPage, () => {
  it('shows every line', async () => {
    openPage();

    expect(
      await screen.findByRole('rowheader', { name: 'Invoices' }),
    ).toBeInstanceOf(HTMLElement);
    expect(
      await screen.findByRole('rowheader', { name: 'Contracts' }),
    ).toBeInstanceOf(HTMLElement);
  });

  it('finds a line by a word in it', async () => {
    openPage();
    await screen.findByRole('rowheader', { name: 'Invoices' });

    await userEvent.type(screen.getByRole('searchbox'), 'Contracts');

    await expect
      .poll(() => screen.queryByRole('rowheader', { name: 'Invoices' }))
      .toBeNull();
    expect(screen.getByRole('rowheader', { name: 'Contracts' })).toBeInstanceOf(
      HTMLElement,
    );
  });

  it('sorts numbers by size', async () => {
    openPage();
    await userEvent.click(await screen.findByRole('button', { name: 'Years' }));

    await expect
      .poll(() =>
        screen
          .getAllByRole('rowheader')
          .map((cell) => cell.textContent?.trim()),
      )
      .toEqual(['Applications', 'Contracts', 'Invoices']);
  });

  it('removes a line, and brings it back', async () => {
    const api = openPage();
    await userEvent.click(
      await screen.findByRole('button', { name: 'Remove Invoices' }),
    );

    await userEvent.click(
      await screen.findByRole('button', { name: 'Bring it back' }),
    );

    expect(
      await screen.findByRole('rowheader', { name: 'Invoices' }),
    ).toBeInstanceOf(HTMLElement);
    expect(api.writes).toHaveLength(2);
  });

  it('puts a line back when it can’t be removed', async () => {
    const api = openPage();
    api.fail('PUT', PATH, 503);

    await userEvent.click(
      await screen.findByRole('button', { name: 'Remove Invoices' }),
    );

    expect(
      await screen.findByText('We couldn’t keep that. Try it again.'),
    ).toBeInstanceOf(HTMLElement);
    expect(screen.getByRole('rowheader', { name: 'Invoices' })).toBeInstanceOf(
      HTMLElement,
    );
  });

  it('switches one on or off', async () => {
    const api = openPage();

    await userEvent.click(
      await screen.findByRole('switch', { name: 'Invoices: Active' }),
    );

    await expect
      .poll(() => api.writes)
      .toMatchObject([
        { body: { rows: [{ id: 'row-1', active: false }, {}, {}] } },
      ]);
  });

  const PATH = 'markets/wheels/settings/compliance/retention/retention-rules';
  const ROWS: readonly RetentionRulesRow[] = [
    {
      id: 'row-1',
      what: 'Invoices',
      years: 10,
      then: 'Delete',
      active: true,
    },
    {
      id: 'row-2',
      what: 'Contracts',
      years: 7,
      then: 'Archive',
      active: true,
    },
    {
      id: 'row-3',
      what: 'Applications',
      years: 1,
      then: 'Delete',
      active: false,
    },
  ];

  function openPage(rows = ROWS) {
    TestBed.configureTestingModule({
      providers: [
        provideRetentionFakes(),
        provideApiClientFake(),
        provideRouter([]),
      ],
    });
    const api = TestBed.inject(ApiClientFake).onGet(PATH, { rows });
    TestBed.createComponent(RetentionRulesPage);
    return api;
  }
});
