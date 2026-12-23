import { TestBed } from '@angular/core/testing';
import { ConnectorsStore } from '@marketplace/automation/connectors/data-access';
import { SourceConnectionRepository } from '@marketplace/entities/source-connection/data-access';
import {
  SourceConnectionRepositoryFake,
  sourceConnectionMother,
} from '@marketplace/entities/source-connection/testing';
import { provideConnectorsFakes } from './provide-connectors-fakes';

describe(provideConnectorsFakes, () => {
  it('starts with a few connected sources', async () => {
    TestBed.configureTestingModule({ providers: [provideConnectorsFakes()] });

    const page = TestBed.runInInjectionContext(() =>
      TestBed.inject(ConnectorsStore).list(),
    );

    await expect.poll(() => page.value()?.total).toBe(5);
  });

  it('knows only what the test told it', () => {
    TestBed.configureTestingModule({
      providers: [
        provideConnectorsFakes({
          sourceConnections: [sourceConnectionMother.build({ id: 'demo:9' })],
        }),
      ],
    });

    expect(
      TestBed.inject(SourceConnectionRepositoryFake).getSourceConnections(),
    ).toMatchObject([{ id: 'demo:9' }]);
  });

  it('can be told to fail', async () => {
    TestBed.configureTestingModule({ providers: [provideConnectorsFakes()] });
    TestBed.inject(SourceConnectionRepositoryFake).refuse(503);

    await expect(
      TestBed.inject(SourceConnectionRepository).get('demo:1'),
    ).rejects.toMatchObject({ status: 503 });
  });
});
