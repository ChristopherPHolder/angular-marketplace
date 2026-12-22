import { TestBed } from '@angular/core/testing';
import { InvoiceRepository } from '@marketplace/entities/invoice/data-access';
import { readInvoice } from '@marketplace/entities/invoice/model';
import {
  InvoiceRepositoryFake,
  provideInvoiceRepositoryFake,
} from './invoice-repository.fake';
import { invoiceMother } from './invoice.mother';

describe(InvoiceRepositoryFake, () => {
  it('lists what it was given, in pages', async () => {
    const { repository } = createInvoiceRepositoryFake();

    const page = await repository.list({ sort: 'id', page: 2, pageSize: 2 });

    expect(page).toMatchObject({
      items: [{ id: 'demo:3' }, { id: 'demo:4' }],
      total: 5,
      page: 2,
    });
  });

  it('keeps a new one, with an id of its own', async () => {
    const { repository, fake } = createInvoiceRepositoryFake();

    const created = await repository.create(invoiceMother.build());

    expect(fake.getInvoices()).toHaveLength(6);
    expect(await repository.get(created.id)).toEqual(created);
  });

  it('refuses a step that is not allowed', async () => {
    const { repository, fake } = createInvoiceRepositoryFake();
    fake.setInvoices([invoiceMother.build({ status: 'draft' })]);

    await expect(
      repository.change('demo:1', { status: 'overdue' }),
    ).rejects.toMatchObject({ status: 409 });
    expect(await repository.change('demo:1', { status: 'open' })).toMatchObject(
      { status: 'open' },
    );
  });

  it('fails on request', async () => {
    const { repository, fake } = createInvoiceRepositoryFake();
    fake.refuse(503);

    await expect(repository.list()).rejects.toMatchObject({ status: 503 });
  });

  it('knows nothing about what was removed', async () => {
    const { repository } = createInvoiceRepositoryFake();

    await repository.remove('demo:1');

    await expect(repository.get('demo:1')).rejects.toMatchObject({
      status: 404,
    });
    expect(await repository.find(['demo:2', 'demo:1'])).toMatchObject([
      { id: 'demo:2' },
    ]);
  });
});

describe('invoiceMother', () => {
  it('makes complete ones that all differ', () => {
    const all = invoiceMother.list(12);

    expect(all.map(readInvoice)).toEqual(all);
    expect(new Set(all.map(({ id }) => id)).size).toBe(12);
  });
});

function createInvoiceRepositoryFake() {
  TestBed.configureTestingModule({
    providers: [provideInvoiceRepositoryFake()],
  });
  const fake = TestBed.inject(InvoiceRepositoryFake);
  fake.setInvoices(invoiceMother.list(5));
  return { fake, repository: TestBed.inject(InvoiceRepository) };
}
