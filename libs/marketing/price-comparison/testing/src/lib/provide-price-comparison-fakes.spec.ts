import { TestBed } from '@angular/core/testing';
import { provideApiClientFake } from '@marketplace/core/api/testing';
import { SourceConnectionRepository } from '@marketplace/entities/source-connection/data-access';
import {
  SourceConnectionRepositoryFake,
  sourceConnectionMother,
} from '@marketplace/entities/source-connection/testing';
import { PriceComparisonStore } from '@marketplace/marketing/price-comparison/data-access';
import { providePriceComparisonFakes } from './provide-price-comparison-fakes';

describe(providePriceComparisonFakes, () => {
  it('starts with a few connected sources', async () => {
    TestBed.configureTestingModule({
      providers: [providePriceComparisonFakes(), provideApiClientFake()],
    });

    const page = TestBed.runInInjectionContext(() =>
      TestBed.inject(PriceComparisonStore).list(),
    );

    await expect.poll(() => page.value()?.total).toBe(5);
  });

  it('knows only what the test told it', () => {
    TestBed.configureTestingModule({
      providers: [
        providePriceComparisonFakes({
          sourceConnections: [sourceConnectionMother.build({ id: 'demo:9' })],
        }),
      ],
    });

    expect(
      TestBed.inject(SourceConnectionRepositoryFake).getSourceConnections(),
    ).toMatchObject([{ id: 'demo:9' }]);
  });

  it('can be told to fail', async () => {
    TestBed.configureTestingModule({
      providers: [providePriceComparisonFakes()],
    });
    TestBed.inject(SourceConnectionRepositoryFake).refuse(503);

    await expect(
      TestBed.inject(SourceConnectionRepository).get('demo:1'),
    ).rejects.toMatchObject({ status: 503 });
  });
});
