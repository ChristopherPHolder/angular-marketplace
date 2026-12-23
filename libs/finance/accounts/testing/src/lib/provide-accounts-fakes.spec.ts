import { TestBed } from '@angular/core/testing';
import { LedgerAccountRepository } from '@marketplace/entities/ledger-account/data-access';
import {
  LedgerAccountRepositoryFake,
  ledgerAccountMother,
} from '@marketplace/entities/ledger-account/testing';
import { AccountsStore } from '@marketplace/finance/accounts/data-access';
import { provideAccountsFakes } from './provide-accounts-fakes';

describe(provideAccountsFakes, () => {
  it('starts with a few accounts in the books', async () => {
    TestBed.configureTestingModule({ providers: [provideAccountsFakes()] });

    const page = TestBed.runInInjectionContext(() =>
      TestBed.inject(AccountsStore).list(),
    );

    await expect.poll(() => page.value()?.total).toBe(5);
  });

  it('knows only what the test told it', () => {
    TestBed.configureTestingModule({
      providers: [
        provideAccountsFakes({
          ledgerAccounts: [ledgerAccountMother.build({ id: 'demo:9' })],
        }),
      ],
    });

    expect(
      TestBed.inject(LedgerAccountRepositoryFake).getLedgerAccounts(),
    ).toMatchObject([{ id: 'demo:9' }]);
  });

  it('can be told to fail', async () => {
    TestBed.configureTestingModule({ providers: [provideAccountsFakes()] });
    TestBed.inject(LedgerAccountRepositoryFake).refuse(503);

    await expect(
      TestBed.inject(LedgerAccountRepository).get('demo:1'),
    ).rejects.toMatchObject({ status: 503 });
  });
});
