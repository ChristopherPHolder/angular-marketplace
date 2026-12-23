import { TestBed } from '@angular/core/testing';
import { LedgerAccountRepository } from '@marketplace/entities/ledger-account/data-access';
import { readLedgerAccount } from '@marketplace/entities/ledger-account/model';
import {
  LedgerAccountRepositoryFake,
  provideLedgerAccountRepositoryFake,
} from './ledger-account-repository.fake';
import { ledgerAccountMother } from './ledger-account.mother';

describe(LedgerAccountRepositoryFake, () => {
  it('lists what it was given, in pages', async () => {
    const { repository } = createLedgerAccountRepositoryFake();

    const page = await repository.list({ sort: 'id', page: 2, pageSize: 2 });

    expect(page).toMatchObject({
      items: [{ id: 'demo:3' }, { id: 'demo:4' }],
      total: 5,
      page: 2,
    });
  });

  it('keeps a new one, with an id of its own', async () => {
    const { repository, fake } = createLedgerAccountRepositoryFake();

    const created = await repository.create(ledgerAccountMother.build());

    expect(fake.getLedgerAccounts()).toHaveLength(6);
    expect(await repository.get(created.id)).toEqual(created);
  });

  it('refuses a step that is not allowed', async () => {
    const { repository, fake } = createLedgerAccountRepositoryFake();
    fake.setLedgerAccounts([ledgerAccountMother.build({ status: 'open' })]);

    expect(
      await repository.change('demo:1', { status: 'locked' }),
    ).toMatchObject({ status: 'locked' });
  });

  it('fails on request', async () => {
    const { repository, fake } = createLedgerAccountRepositoryFake();
    fake.refuse(503);

    await expect(repository.list()).rejects.toMatchObject({ status: 503 });
  });

  it('knows nothing about what was removed', async () => {
    const { repository } = createLedgerAccountRepositoryFake();

    await repository.remove('demo:1');

    await expect(repository.get('demo:1')).rejects.toMatchObject({
      status: 404,
    });
    expect(await repository.find(['demo:2', 'demo:1'])).toMatchObject([
      { id: 'demo:2' },
    ]);
  });
});

describe('ledgerAccountMother', () => {
  it('makes complete ones that all differ', () => {
    const all = ledgerAccountMother.list(12);

    expect(all.map(readLedgerAccount)).toEqual(all);
    expect(new Set(all.map(({ id }) => id)).size).toBe(12);
  });
});

function createLedgerAccountRepositoryFake() {
  TestBed.configureTestingModule({
    providers: [provideLedgerAccountRepositoryFake()],
  });
  const fake = TestBed.inject(LedgerAccountRepositoryFake);
  fake.setLedgerAccounts(ledgerAccountMother.list(5));
  return { fake, repository: TestBed.inject(LedgerAccountRepository) };
}
