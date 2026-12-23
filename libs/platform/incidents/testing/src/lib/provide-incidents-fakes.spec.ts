import { TestBed } from '@angular/core/testing';
import { provideApiClientFake } from '@marketplace/core/api/testing';
import { ClientRepository } from '@marketplace/entities/client/data-access';
import {
  ClientRepositoryFake,
  clientMother,
} from '@marketplace/entities/client/testing';
import { IncidentsStore } from '@marketplace/platform/incidents/data-access';
import { provideIncidentsFakes } from './provide-incidents-fakes';

describe(provideIncidentsFakes, () => {
  it('starts with a few clients', async () => {
    TestBed.configureTestingModule({
      providers: [provideIncidentsFakes(), provideApiClientFake()],
    });

    const page = TestBed.runInInjectionContext(() =>
      TestBed.inject(IncidentsStore).list(),
    );

    await expect.poll(() => page.value()?.total).toBe(5);
  });

  it('knows only what the test told it', () => {
    TestBed.configureTestingModule({
      providers: [
        provideIncidentsFakes({
          clients: [clientMother.build({ id: 'demo:9' })],
        }),
      ],
    });

    expect(TestBed.inject(ClientRepositoryFake).getClients()).toMatchObject([
      { id: 'demo:9' },
    ]);
  });

  it('can be told to fail', async () => {
    TestBed.configureTestingModule({ providers: [provideIncidentsFakes()] });
    TestBed.inject(ClientRepositoryFake).refuse(503);

    await expect(
      TestBed.inject(ClientRepository).get('demo:1'),
    ).rejects.toMatchObject({ status: 503 });
  });
});
