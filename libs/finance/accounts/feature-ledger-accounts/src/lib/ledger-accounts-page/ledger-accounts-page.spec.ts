import { TestBed } from '@angular/core/testing';
import {
  Router,
  provideRouter,
  withComponentInputBinding,
} from '@angular/router';
import { RouterTestingHarness } from '@angular/router/testing';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { ledgerAccountTitle } from '@marketplace/entities/ledger-account/model';
import {
  LedgerAccountRepositoryFake,
  ledgerAccountMother,
} from '@marketplace/entities/ledger-account/testing';
import {
  AccountsSeed,
  provideAccountsFakes,
} from '@marketplace/finance/accounts/testing';
import { LedgerAccountsPage } from '../ledger-accounts-page/ledger-accounts-page';

describe(LedgerAccountsPage, () => {
  it('shows what there is', async () => {
    const ledgerAccounts = ledgerAccountMother.list(3, {});
    await openPage({ ledgerAccounts });

    expect(
      await screen.findByRole('heading', { level: 1, name: 'Ledger accounts' }),
    ).toBeInstanceOf(HTMLElement);
    expect(
      (await screen.findAllByText(ledgerAccountTitle(ledgerAccounts[0])))
        .length,
    ).toBeGreaterThan(0);
  });

  it('finds by words, and keeps them in the address', async () => {
    await openPage({
      ledgerAccounts: [
        ledgerAccountMother.build({ id: 'demo:1', name: 'Lantern' }),
        ledgerAccountMother.build({ id: 'demo:2', name: 'Compass' }),
      ],
    });
    await screen.findAllByText('Compass');

    await userEvent.type(screen.getByRole('searchbox'), 'lantern{Enter}');

    await expect.poll(() => screen.queryAllByText('Compass')).toEqual([]);
    expect((await screen.findAllByText('Lantern')).length).toBeGreaterThan(0);
    expect(TestBed.inject(Router).url).toContain('q=lantern');
  });

  it('says so when nothing fits, and shows everything again', async () => {
    await openPage(
      { ledgerAccounts: ledgerAccountMother.list(2, {}) },
      '?q=xyzzy',
    );

    await userEvent.click(
      await screen.findByRole('button', { name: 'Show everything' }),
    );

    await expect.poll(() => screen.queryByText('Nothing fits')).toBeNull();
    expect(TestBed.inject(Router).url).not.toContain('q=');
  });

  it('can be tried again when it fails', async () => {
    const ledgerAccounts = ledgerAccountMother.list(1, {});
    await openPage({ ledgerAccounts }, '', 503);
    const again = await screen.findByRole('button', { name: 'Try again' });

    TestBed.inject(LedgerAccountRepositoryFake).refuse(undefined);
    await userEvent.click(again);

    expect(
      (await screen.findAllByText(ledgerAccountTitle(ledgerAccounts[0])))
        .length,
    ).toBeGreaterThan(0);
  });

  it('does the same with several at once', async () => {
    await openPage({
      ledgerAccounts: ledgerAccountMother.list(2, { status: 'open' }),
    });

    await userEvent.click(
      await screen.findByRole('checkbox', { name: 'Choose all on this page' }),
    );
    await userEvent.click(
      await screen.findByRole('button', { name: 'Lock (2)' }),
    );

    await expect
      .poll(() =>
        TestBed.inject(LedgerAccountRepositoryFake)
          .getLedgerAccounts()
          .map(({ status }) => status),
      )
      .toEqual(['locked', 'locked']);
  });

  it('starts with the filters from the address', async () => {
    const [first, second] = ledgerAccountMother.list(2);
    await openPage(
      {
        ledgerAccounts: [
          { ...first, status: 'open' },
          { ...second, status: 'locked' },
        ],
      },
      '?status=locked',
    );

    expect(
      (await screen.findAllByText(ledgerAccountTitle(second))).length,
    ).toBeGreaterThan(0);
    expect(screen.queryAllByText(ledgerAccountTitle(first))).toEqual([]);
  });

  async function openPage(seed: AccountsSeed, query = '', refusal?: number) {
    TestBed.configureTestingModule({
      providers: [
        provideAccountsFakes(seed),
        provideRouter(
          [{ path: 'page', component: LedgerAccountsPage }],
          withComponentInputBinding(),
        ),
      ],
    });
    TestBed.inject(LedgerAccountRepositoryFake).refuse(refusal);
    await RouterTestingHarness.create(`/page${query}`);
  }
});
