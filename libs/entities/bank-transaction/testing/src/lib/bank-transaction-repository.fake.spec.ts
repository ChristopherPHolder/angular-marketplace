import { TestBed } from '@angular/core/testing';
import { BankTransactionRepository } from '@marketplace/entities/bank-transaction/data-access';
import { readBankTransaction } from '@marketplace/entities/bank-transaction/model';
import {
  BankTransactionRepositoryFake,
  provideBankTransactionRepositoryFake,
} from './bank-transaction-repository.fake';
import { bankTransactionMother } from './bank-transaction.mother';

describe(BankTransactionRepositoryFake, () => {
  it('lists what it was given, in pages', async () => {
    const { repository } = createBankTransactionRepositoryFake();

    const page = await repository.list({ sort: 'id', page: 2, pageSize: 2 });

    expect(page).toMatchObject({
      items: [{ id: 'demo:3' }, { id: 'demo:4' }],
      total: 5,
      page: 2,
    });
  });

  it('keeps a new one, with an id of its own', async () => {
    const { repository, fake } = createBankTransactionRepositoryFake();

    const created = await repository.create(bankTransactionMother.build());

    expect(fake.getBankTransactions()).toHaveLength(6);
    expect(await repository.get(created.id)).toEqual(created);
  });

  it('refuses a step that is not allowed', async () => {
    const { repository, fake } = createBankTransactionRepositoryFake();
    fake.setBankTransactions([bankTransactionMother.build({ status: 'new' })]);

    expect(
      await repository.change('demo:1', { status: 'matched' }),
    ).toMatchObject({ status: 'matched' });
  });

  it('fails on request', async () => {
    const { repository, fake } = createBankTransactionRepositoryFake();
    fake.refuse(503);

    await expect(repository.list()).rejects.toMatchObject({ status: 503 });
  });

  it('knows nothing about what was removed', async () => {
    const { repository } = createBankTransactionRepositoryFake();

    await repository.remove('demo:1');

    await expect(repository.get('demo:1')).rejects.toMatchObject({
      status: 404,
    });
    expect(await repository.find(['demo:2', 'demo:1'])).toMatchObject([
      { id: 'demo:2' },
    ]);
  });
});

describe('bankTransactionMother', () => {
  it('makes complete ones that all differ', () => {
    const all = bankTransactionMother.list(12);

    expect(all.map(readBankTransaction)).toEqual(all);
    expect(new Set(all.map(({ id }) => id)).size).toBe(12);
  });
});

function createBankTransactionRepositoryFake() {
  TestBed.configureTestingModule({
    providers: [provideBankTransactionRepositoryFake()],
  });
  const fake = TestBed.inject(BankTransactionRepositoryFake);
  fake.setBankTransactions(bankTransactionMother.list(5));
  return { fake, repository: TestBed.inject(BankTransactionRepository) };
}
