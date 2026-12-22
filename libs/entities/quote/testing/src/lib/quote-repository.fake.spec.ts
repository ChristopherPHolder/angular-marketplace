import { TestBed } from '@angular/core/testing';
import { QuoteRepository } from '@marketplace/entities/quote/data-access';
import { readQuote } from '@marketplace/entities/quote/model';
import {
  QuoteRepositoryFake,
  provideQuoteRepositoryFake,
} from './quote-repository.fake';
import { quoteMother } from './quote.mother';

describe(QuoteRepositoryFake, () => {
  it('lists what it was given, in pages', async () => {
    const { repository } = createQuoteRepositoryFake();

    const page = await repository.list({ sort: 'id', page: 2, pageSize: 2 });

    expect(page).toMatchObject({
      items: [{ id: 'demo:3' }, { id: 'demo:4' }],
      total: 5,
      page: 2,
    });
  });

  it('keeps a new one, with an id of its own', async () => {
    const { repository, fake } = createQuoteRepositoryFake();

    const created = await repository.create(quoteMother.build());

    expect(fake.getQuotes()).toHaveLength(6);
    expect(await repository.get(created.id)).toEqual(created);
  });

  it('refuses a step that is not allowed', async () => {
    const { repository, fake } = createQuoteRepositoryFake();
    fake.setQuotes([quoteMother.build({ status: 'requested' })]);

    await expect(
      repository.change('demo:1', { status: 'accepted' }),
    ).rejects.toMatchObject({ status: 409 });
    expect(
      await repository.change('demo:1', { status: 'offered' }),
    ).toMatchObject({ status: 'offered' });
  });

  it('fails on request', async () => {
    const { repository, fake } = createQuoteRepositoryFake();
    fake.refuse(503);

    await expect(repository.list()).rejects.toMatchObject({ status: 503 });
  });

  it('knows nothing about what was removed', async () => {
    const { repository } = createQuoteRepositoryFake();

    await repository.remove('demo:1');

    await expect(repository.get('demo:1')).rejects.toMatchObject({
      status: 404,
    });
    expect(await repository.find(['demo:2', 'demo:1'])).toMatchObject([
      { id: 'demo:2' },
    ]);
  });
});

describe('quoteMother', () => {
  it('makes complete ones that all differ', () => {
    const all = quoteMother.list(12);

    expect(all.map(readQuote)).toEqual(all);
    expect(new Set(all.map(({ id }) => id)).size).toBe(12);
  });
});

function createQuoteRepositoryFake() {
  TestBed.configureTestingModule({ providers: [provideQuoteRepositoryFake()] });
  const fake = TestBed.inject(QuoteRepositoryFake);
  fake.setQuotes(quoteMother.list(5));
  return { fake, repository: TestBed.inject(QuoteRepository) };
}
