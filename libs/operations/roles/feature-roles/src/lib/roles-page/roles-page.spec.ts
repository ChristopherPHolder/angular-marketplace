import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import {
  ApiClientFake,
  provideApiClientFake,
} from '@marketplace/core/api/testing';
import { provideRolesFakes } from '@marketplace/operations/roles/testing';
import { RolesRow } from '../read-roles';
import { RolesPage } from '../roles-page/roles-page';

describe(RolesPage, () => {
  it('shows every line', async () => {
    openPage();

    expect(
      await screen.findByRole('rowheader', { name: 'Support' }),
    ).toBeInstanceOf(HTMLElement);
    expect(
      await screen.findByRole('rowheader', { name: 'Finance' }),
    ).toBeInstanceOf(HTMLElement);
  });

  it('finds a line by a word in it', async () => {
    openPage();
    await screen.findByRole('rowheader', { name: 'Support' });

    await userEvent.type(screen.getByRole('searchbox'), 'Finance');

    await expect
      .poll(() => screen.queryByRole('rowheader', { name: 'Support' }))
      .toBeNull();
    expect(screen.getByRole('rowheader', { name: 'Finance' })).toBeInstanceOf(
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
      .toEqual(['Administrator', 'Finance', 'Support']);
  });

  it('removes a line, and brings it back', async () => {
    const api = openPage();
    await userEvent.click(
      await screen.findByRole('button', { name: 'Remove Support' }),
    );

    await userEvent.click(
      await screen.findByRole('button', { name: 'Bring it back' }),
    );

    expect(
      await screen.findByRole('rowheader', { name: 'Support' }),
    ).toBeInstanceOf(HTMLElement);
    expect(api.writes).toHaveLength(2);
  });

  it('puts a line back when it can’t be removed', async () => {
    const api = openPage();
    api.fail('PUT', PATH, 503);

    await userEvent.click(
      await screen.findByRole('button', { name: 'Remove Support' }),
    );

    expect(
      await screen.findByText('We couldn’t keep that. Try it again.'),
    ).toBeInstanceOf(HTMLElement);
    expect(screen.getByRole('rowheader', { name: 'Support' })).toBeInstanceOf(
      HTMLElement,
    );
  });

  const PATH = 'markets/wheels/settings/operations/roles/roles';
  const ROWS: readonly RolesRow[] = [
    {
      id: 'row-1',
      role: 'Support',
      people: 14,
      maySee: 'Cases, orders, people',
      mayChange: 'Cases',
    },
    {
      id: 'row-2',
      role: 'Finance',
      people: 3,
      maySee: 'Payments, payouts',
      mayChange: 'Refunds up to 500',
    },
    {
      id: 'row-3',
      role: 'Administrator',
      people: 2,
      maySee: 'Everything',
      mayChange: 'Everything',
    },
  ];

  function openPage(rows = ROWS) {
    TestBed.configureTestingModule({
      providers: [
        provideRolesFakes(),
        provideApiClientFake(),
        provideRouter([]),
      ],
    });
    const api = TestBed.inject(ApiClientFake).onGet(PATH, { rows });
    TestBed.createComponent(RolesPage);
    return api;
  }
});
