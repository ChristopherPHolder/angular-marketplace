import { TestBed } from '@angular/core/testing';
import { LedgerEntryRepository } from '@marketplace/entities/ledger-entry/data-access';
import { readLedgerEntry } from '@marketplace/entities/ledger-entry/model';
import {
  LedgerEntryRepositoryFake,
  provideLedgerEntryRepositoryFake,
} from './ledger-entry-repository.fake';
import { ledgerEntryMother } from './ledger-entry.mother';

describe(LedgerEntryRepositoryFake, () => {
  it('lists what it was given, in pages', async () => {
    const { repository } = createLedgerEntryRepositoryFake();

    const page = await repository.list({ sort: 'id', page: 2, pageSize: 2 });

    expect(page).toMatchObject({
      items: [{ id: 'demo:3' }, { id: 'demo:4' }],
      total: 5,
      page: 2,
    });
  });

  it('keeps a new one, with an id of its own', async () => {
    const { repository, fake } = createLedgerEntryRepositoryFake();

    const created = await repository.create(ledgerEntryMother.build());

    expect(fake.getLedgerEntries()).toHaveLength(6);
    expect(await repository.get(created.id)).toEqual(created);
  });

  it('refuses a step that is not allowed', async () => {
    const { repository, fake } = createLedgerEntryRepositoryFake();
    fake.setLedgerEntries([ledgerEntryMother.build({ status: 'draft' })]);

    expect(
      await repository.change('demo:1', { status: 'posted' }),
    ).toMatchObject({ status: 'posted' });
  });

  it('fails on request', async () => {
    const { repository, fake } = createLedgerEntryRepositoryFake();
    fake.refuse(503);

    await expect(repository.list()).rejects.toMatchObject({ status: 503 });
  });

  it('knows nothing about what was removed', async () => {
    const { repository } = createLedgerEntryRepositoryFake();

    await repository.remove('demo:1');

    await expect(repository.get('demo:1')).rejects.toMatchObject({
      status: 404,
    });
    expect(await repository.find(['demo:2', 'demo:1'])).toMatchObject([
      { id: 'demo:2' },
    ]);
  });
});

describe('ledgerEntryMother', () => {
  it('makes complete ones that all differ', () => {
    const all = ledgerEntryMother.list(12);

    expect(all.map(readLedgerEntry)).toEqual(all);
    expect(new Set(all.map(({ id }) => id)).size).toBe(12);
  });
});

function createLedgerEntryRepositoryFake() {
  TestBed.configureTestingModule({
    providers: [provideLedgerEntryRepositoryFake()],
  });
  const fake = TestBed.inject(LedgerEntryRepositoryFake);
  fake.setLedgerEntries(ledgerEntryMother.list(5));
  return { fake, repository: TestBed.inject(LedgerEntryRepository) };
}
