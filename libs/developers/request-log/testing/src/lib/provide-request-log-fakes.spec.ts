import { TestBed } from '@angular/core/testing';
import { RequestLogStore } from '@marketplace/developers/request-log/data-access';
import { ApiRequestRepository } from '@marketplace/entities/api-request/data-access';
import {
  ApiRequestRepositoryFake,
  apiRequestMother,
} from '@marketplace/entities/api-request/testing';
import { provideRequestLogFakes } from './provide-request-log-fakes';

describe(provideRequestLogFakes, () => {
  it('starts with a few requests', async () => {
    TestBed.configureTestingModule({ providers: [provideRequestLogFakes()] });

    const page = TestBed.runInInjectionContext(() =>
      TestBed.inject(RequestLogStore).list(),
    );

    await expect.poll(() => page.value()?.total).toBe(5);
  });

  it('knows only what the test told it', () => {
    TestBed.configureTestingModule({
      providers: [
        provideRequestLogFakes({
          apiRequests: [apiRequestMother.build({ id: 'demo:9' })],
        }),
      ],
    });

    expect(
      TestBed.inject(ApiRequestRepositoryFake).getApiRequests(),
    ).toMatchObject([{ id: 'demo:9' }]);
  });

  it('can be told to fail', async () => {
    TestBed.configureTestingModule({ providers: [provideRequestLogFakes()] });
    TestBed.inject(ApiRequestRepositoryFake).refuse(503);

    await expect(
      TestBed.inject(ApiRequestRepository).get('demo:1'),
    ).rejects.toMatchObject({ status: 503 });
  });
});
