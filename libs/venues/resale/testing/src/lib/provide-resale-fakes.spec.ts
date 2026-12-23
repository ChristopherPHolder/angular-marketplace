import { TestBed } from '@angular/core/testing';
import { provideApiClientFake } from '@marketplace/core/api/testing';
import { TicketRepository } from '@marketplace/entities/ticket/data-access';
import {
  TicketRepositoryFake,
  ticketMother,
} from '@marketplace/entities/ticket/testing';
import { ResaleStore } from '@marketplace/venues/resale/data-access';
import { provideResaleFakes } from './provide-resale-fakes';

describe(provideResaleFakes, () => {
  it('starts with a few tickets', async () => {
    TestBed.configureTestingModule({
      providers: [provideResaleFakes(), provideApiClientFake()],
    });

    const page = TestBed.runInInjectionContext(() =>
      TestBed.inject(ResaleStore).list(),
    );

    await expect.poll(() => page.value()?.total).toBe(5);
  });

  it('knows only what the test told it', () => {
    TestBed.configureTestingModule({
      providers: [
        provideResaleFakes({ tickets: [ticketMother.build({ id: 'demo:9' })] }),
      ],
    });

    expect(TestBed.inject(TicketRepositoryFake).getTickets()).toMatchObject([
      { id: 'demo:9' },
    ]);
  });

  it('can be told to fail', async () => {
    TestBed.configureTestingModule({ providers: [provideResaleFakes()] });
    TestBed.inject(TicketRepositoryFake).refuse(503);

    await expect(
      TestBed.inject(TicketRepository).get('demo:1'),
    ).rejects.toMatchObject({ status: 503 });
  });
});
