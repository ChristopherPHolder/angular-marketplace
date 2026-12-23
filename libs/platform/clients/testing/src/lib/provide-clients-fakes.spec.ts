import { TestBed } from '@angular/core/testing';
import { provideApiClientFake } from '@marketplace/core/api/testing';
import { ClientRepository } from '@marketplace/entities/client/data-access';
import {
  ClientRepositoryFake,
  clientMother,
} from '@marketplace/entities/client/testing';
import { ClientsStore } from '@marketplace/platform/clients/data-access';
import { provideClientsFakes } from './provide-clients-fakes';

describe(provideClientsFakes, () => {
  it('starts with a few clients', async () => {
    TestBed.configureTestingModule({
      providers: [provideClientsFakes(), provideApiClientFake()],
    });

    const page = TestBed.runInInjectionContext(() =>
      TestBed.inject(ClientsStore).list(),
    );

    await expect.poll(() => page.value()?.total).toBe(5);
  });

  it('knows only what the test told it', () => {
    TestBed.configureTestingModule({
      providers: [
        provideClientsFakes({
          clients: [clientMother.build({ id: 'demo:9' })],
        }),
      ],
    });

    expect(TestBed.inject(ClientRepositoryFake).getClients()).toMatchObject([
      { id: 'demo:9' },
    ]);
  });

  it('can be told to fail', async () => {
    TestBed.configureTestingModule({ providers: [provideClientsFakes()] });
    TestBed.inject(ClientRepositoryFake).refuse(503);

    await expect(
      TestBed.inject(ClientRepository).get('demo:1'),
    ).rejects.toMatchObject({ status: 503 });
  });
});
