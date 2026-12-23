import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { provideOrganizationsFakes } from '@marketplace/account/organizations/testing';
import {
  ApiClientFake,
  provideApiClientFake,
} from '@marketplace/core/api/testing';
import { CompanyMembersPage } from '../company-members-page/company-members-page';
import { CompanyMembersRow } from '../read-company-members';

describe(CompanyMembersPage, () => {
  it('shows every line', async () => {
    openPage();

    expect(
      await screen.findByRole('rowheader', { name: 'Ada Fennimore' }),
    ).toBeInstanceOf(HTMLElement);
    expect(
      await screen.findByRole('rowheader', { name: 'Milo Castellan' }),
    ).toBeInstanceOf(HTMLElement);
  });

  it('finds a line by a word in it', async () => {
    openPage();
    await screen.findByRole('rowheader', { name: 'Ada Fennimore' });

    await userEvent.type(screen.getByRole('searchbox'), 'Milo Castellan');

    await expect
      .poll(() => screen.queryByRole('rowheader', { name: 'Ada Fennimore' }))
      .toBeNull();
    expect(
      screen.getByRole('rowheader', { name: 'Milo Castellan' }),
    ).toBeInstanceOf(HTMLElement);
  });

  it('sorts numbers by size', async () => {
    openPage();
    await userEvent.click(
      await screen.findByRole('button', { name: 'Spending limit' }),
    );

    await expect
      .poll(() =>
        screen
          .getAllByRole('rowheader')
          .map((cell) => cell.textContent?.trim()),
      )
      .toEqual([
        'Theo Varga',
        'Ines Harrow',
        'Milo Castellan',
        'Ada Fennimore',
      ]);
  });

  it('removes a line, and brings it back', async () => {
    const api = openPage();
    await userEvent.click(
      await screen.findByRole('button', { name: 'Remove Ada Fennimore' }),
    );

    await userEvent.click(
      await screen.findByRole('button', { name: 'Bring it back' }),
    );

    expect(
      await screen.findByRole('rowheader', { name: 'Ada Fennimore' }),
    ).toBeInstanceOf(HTMLElement);
    expect(api.writes).toHaveLength(2);
  });

  it('puts a line back when it can’t be removed', async () => {
    const api = openPage();
    api.fail('PUT', PATH, 503);

    await userEvent.click(
      await screen.findByRole('button', { name: 'Remove Ada Fennimore' }),
    );

    expect(
      await screen.findByText('We couldn’t keep that. Try it again.'),
    ).toBeInstanceOf(HTMLElement);
    expect(
      screen.getByRole('rowheader', { name: 'Ada Fennimore' }),
    ).toBeInstanceOf(HTMLElement);
  });

  it('switches one on or off', async () => {
    const api = openPage();

    await userEvent.click(
      await screen.findByRole('switch', { name: 'Ada Fennimore: May approve' }),
    );

    await expect
      .poll(() => api.writes)
      .toMatchObject([
        { body: { rows: [{ id: 'row-1', mayApprove: false }, {}, {}, {}] } },
      ]);
  });

  const PATH = 'markets/wheels/settings/account/organizations/company-members';
  const ROWS: readonly CompanyMembersRow[] = [
    {
      id: 'row-1',
      name: 'Ada Fennimore',
      role: 'Purchasing lead',
      spendingLimit: 20000,
      mayApprove: true,
    },
    {
      id: 'row-2',
      name: 'Milo Castellan',
      role: 'Workshop',
      spendingLimit: 1500,
      mayApprove: false,
    },
    {
      id: 'row-3',
      name: 'Ines Harrow',
      role: 'Office',
      spendingLimit: 500,
      mayApprove: false,
    },
    {
      id: 'row-4',
      name: 'Theo Varga',
      role: 'Bookkeeping',
      spendingLimit: 0,
      mayApprove: true,
    },
  ];

  function openPage(rows = ROWS) {
    TestBed.configureTestingModule({
      providers: [
        provideOrganizationsFakes(),
        provideApiClientFake(),
        provideRouter([]),
      ],
    });
    const api = TestBed.inject(ApiClientFake).onGet(PATH, { rows });
    TestBed.createComponent(CompanyMembersPage);
    return api;
  }
});
