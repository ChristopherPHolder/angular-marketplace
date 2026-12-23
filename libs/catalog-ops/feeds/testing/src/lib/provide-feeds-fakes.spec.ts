import { TestBed } from '@angular/core/testing';
import { FeedsStore } from '@marketplace/catalog-ops/feeds/data-access';
import { provideApiClientFake } from '@marketplace/core/api/testing';
import { SourceConnectionRepository } from '@marketplace/entities/source-connection/data-access';
import {
  SourceConnectionRepositoryFake,
  sourceConnectionMother,
} from '@marketplace/entities/source-connection/testing';
import { provideFeedsFakes } from './provide-feeds-fakes';

describe(provideFeedsFakes, () => {
  it('starts with a few connected sources', async () => {
    TestBed.configureTestingModule({
      providers: [provideFeedsFakes(), provideApiClientFake()],
    });

    const page = TestBed.runInInjectionContext(() =>
      TestBed.inject(FeedsStore).list(),
    );

    await expect.poll(() => page.value()?.total).toBe(5);
  });

  it('knows only what the test told it', () => {
    TestBed.configureTestingModule({
      providers: [
        provideFeedsFakes({
          sourceConnections: [sourceConnectionMother.build({ id: 'demo:9' })],
        }),
      ],
    });

    expect(
      TestBed.inject(SourceConnectionRepositoryFake).getSourceConnections(),
    ).toMatchObject([{ id: 'demo:9' }]);
  });

  it('can be told to fail', async () => {
    TestBed.configureTestingModule({ providers: [provideFeedsFakes()] });
    TestBed.inject(SourceConnectionRepositoryFake).refuse(503);

    await expect(
      TestBed.inject(SourceConnectionRepository).get('demo:1'),
    ).rejects.toMatchObject({ status: 503 });
  });
});
