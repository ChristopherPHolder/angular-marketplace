import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { provideOrganizationsFakes } from '@marketplace/account/organizations/testing';
import {
  ApiClientFake,
  provideApiClientFake,
} from '@marketplace/core/api/testing';
import { ApprovalsPage } from '../approvals-page/approvals-page';
import { ApprovalsRow } from '../read-approvals';

describe(ApprovalsPage, () => {
  it('shows every line', async () => {
    openPage();

    expect(
      await screen.findByRole('rowheader', { name: 'Two pallets of shelving' }),
    ).toBeInstanceOf(HTMLElement);
    expect(
      await screen.findByRole('rowheader', {
        name: 'Printer for the second floor',
      }),
    ).toBeInstanceOf(HTMLElement);
  });

  it('finds a line by a word in it', async () => {
    openPage();
    await screen.findByRole('rowheader', { name: 'Two pallets of shelving' });

    await userEvent.type(
      screen.getByRole('searchbox'),
      'Printer for the second floor',
    );

    await expect
      .poll(() =>
        screen.queryByRole('rowheader', { name: 'Two pallets of shelving' }),
      )
      .toBeNull();
    expect(
      screen.getByRole('rowheader', { name: 'Printer for the second floor' }),
    ).toBeInstanceOf(HTMLElement);
  });

  it('sorts numbers by size', async () => {
    openPage();
    await userEvent.click(
      await screen.findByRole('button', { name: 'Amount' }),
    );

    await expect
      .poll(() =>
        screen
          .getAllByRole('rowheader')
          .map((cell) => cell.textContent?.trim()),
      )
      .toEqual([
        'Printer for the second floor',
        'Safety boots, ten pairs',
        'Two pallets of shelving',
      ]);
  });

  it('removes a line, and brings it back', async () => {
    const api = openPage();
    await userEvent.click(
      await screen.findByRole('button', {
        name: 'Remove Two pallets of shelving',
      }),
    );

    await userEvent.click(
      await screen.findByRole('button', { name: 'Bring it back' }),
    );

    expect(
      await screen.findByRole('rowheader', { name: 'Two pallets of shelving' }),
    ).toBeInstanceOf(HTMLElement);
    expect(api.writes).toHaveLength(2);
  });

  it('puts a line back when it can’t be removed', async () => {
    const api = openPage();
    api.fail('PUT', PATH, 503);

    await userEvent.click(
      await screen.findByRole('button', {
        name: 'Remove Two pallets of shelving',
      }),
    );

    expect(
      await screen.findByText('We couldn’t keep that. Try it again.'),
    ).toBeInstanceOf(HTMLElement);
    expect(
      screen.getByRole('rowheader', { name: 'Two pallets of shelving' }),
    ).toBeInstanceOf(HTMLElement);
  });

  it('switches one on or off', async () => {
    const api = openPage();

    await userEvent.click(
      await screen.findByRole('switch', {
        name: 'Two pallets of shelving: Approved',
      }),
    );

    await expect
      .poll(() => api.writes)
      .toMatchObject([
        { body: { rows: [{ id: 'row-1', approved: true }, {}, {}] } },
      ]);
  });

  const PATH = 'markets/wheels/settings/account/organizations/approvals';
  const ROWS: readonly ApprovalsRow[] = [
    {
      id: 'row-1',
      what: 'Two pallets of shelving',
      askedBy: 'Milo Castellan',
      amount: 2380,
      neededBy: 'Friday',
      approved: false,
    },
    {
      id: 'row-2',
      what: 'Printer for the second floor',
      askedBy: 'Ines Harrow',
      amount: 640,
      neededBy: 'Next week',
      approved: false,
    },
    {
      id: 'row-3',
      what: 'Safety boots, ten pairs',
      askedBy: 'Milo Castellan',
      amount: 890,
      neededBy: 'Today',
      approved: true,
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
    TestBed.createComponent(ApprovalsPage);
    return api;
  }
});
