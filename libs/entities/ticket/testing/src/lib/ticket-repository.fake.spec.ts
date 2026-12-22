import { TestBed } from '@angular/core/testing';
import { TicketRepository } from '@marketplace/entities/ticket/data-access';
import { readTicket } from '@marketplace/entities/ticket/model';
import {
  TicketRepositoryFake,
  provideTicketRepositoryFake,
} from './ticket-repository.fake';
import { ticketMother } from './ticket.mother';

describe(TicketRepositoryFake, () => {
  it('lists what it was given, in pages', async () => {
    const { repository } = createTicketRepositoryFake();

    const page = await repository.list({ sort: 'id', page: 2, pageSize: 2 });

    expect(page).toMatchObject({
      items: [{ id: 'demo:3' }, { id: 'demo:4' }],
      total: 5,
      page: 2,
    });
  });

  it('keeps a new one, with an id of its own', async () => {
    const { repository, fake } = createTicketRepositoryFake();

    const created = await repository.create(ticketMother.build());

    expect(fake.getTickets()).toHaveLength(6);
    expect(await repository.get(created.id)).toEqual(created);
  });

  it('refuses a step that is not allowed', async () => {
    const { repository, fake } = createTicketRepositoryFake();
    fake.setTickets([ticketMother.build({ status: 'reserved' })]);

    await expect(
      repository.change('demo:1', { status: 'offered' }),
    ).rejects.toMatchObject({ status: 409 });
    expect(
      await repository.change('demo:1', { status: 'valid' }),
    ).toMatchObject({ status: 'valid' });
  });

  it('fails on request', async () => {
    const { repository, fake } = createTicketRepositoryFake();
    fake.refuse(503);

    await expect(repository.list()).rejects.toMatchObject({ status: 503 });
  });

  it('knows nothing about what was removed', async () => {
    const { repository } = createTicketRepositoryFake();

    await repository.remove('demo:1');

    await expect(repository.get('demo:1')).rejects.toMatchObject({
      status: 404,
    });
    expect(await repository.find(['demo:2', 'demo:1'])).toMatchObject([
      { id: 'demo:2' },
    ]);
  });
});

describe('ticketMother', () => {
  it('makes complete ones that all differ', () => {
    const all = ticketMother.list(12);

    expect(all.map(readTicket)).toEqual(all);
    expect(new Set(all.map(({ id }) => id)).size).toBe(12);
  });
});

function createTicketRepositoryFake() {
  TestBed.configureTestingModule({
    providers: [provideTicketRepositoryFake()],
  });
  const fake = TestBed.inject(TicketRepositoryFake);
  fake.setTickets(ticketMother.list(5));
  return { fake, repository: TestBed.inject(TicketRepository) };
}
