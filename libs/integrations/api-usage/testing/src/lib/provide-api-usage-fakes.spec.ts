import { TestBed } from '@angular/core/testing';
import { provideApiClientFake } from '@marketplace/core/api/testing';
import { ApiRequestRepository } from '@marketplace/entities/api-request/data-access';
import {
  ApiRequestRepositoryFake,
  apiRequestMother,
} from '@marketplace/entities/api-request/testing';
import { ApiUsageStore } from '@marketplace/integrations/api-usage/data-access';
import { provideApiUsageFakes } from './provide-api-usage-fakes';

describe(provideApiUsageFakes, () => {
  it('starts with a few requests', async () => {
    TestBed.configureTestingModule({
      providers: [provideApiUsageFakes(), provideApiClientFake()],
    });

    const page = TestBed.runInInjectionContext(() =>
      TestBed.inject(ApiUsageStore).list(),
    );

    await expect.poll(() => page.value()?.total).toBe(5);
  });

  it('knows only what the test told it', () => {
    TestBed.configureTestingModule({
      providers: [
        provideApiUsageFakes({
          apiRequests: [apiRequestMother.build({ id: 'demo:9' })],
        }),
      ],
    });

    expect(
      TestBed.inject(ApiRequestRepositoryFake).getApiRequests(),
    ).toMatchObject([{ id: 'demo:9' }]);
  });

  it('can be told to fail', async () => {
    TestBed.configureTestingModule({ providers: [provideApiUsageFakes()] });
    TestBed.inject(ApiRequestRepositoryFake).refuse(503);

    await expect(
      TestBed.inject(ApiRequestRepository).get('demo:1'),
    ).rejects.toMatchObject({ status: 503 });
  });
});
