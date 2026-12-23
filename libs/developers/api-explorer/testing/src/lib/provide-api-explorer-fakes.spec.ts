import { TestBed } from '@angular/core/testing';
import { provideApiClientFake } from '@marketplace/core/api/testing';
import { ApiExplorerStore } from '@marketplace/developers/api-explorer/data-access';
import { ApiKeyRepository } from '@marketplace/entities/api-key/data-access';
import {
  ApiKeyRepositoryFake,
  apiKeyMother,
} from '@marketplace/entities/api-key/testing';
import { provideApiExplorerFakes } from './provide-api-explorer-fakes';

describe(provideApiExplorerFakes, () => {
  it('starts with a few aPI keys', async () => {
    TestBed.configureTestingModule({
      providers: [provideApiExplorerFakes(), provideApiClientFake()],
    });

    const page = TestBed.runInInjectionContext(() =>
      TestBed.inject(ApiExplorerStore).list(),
    );

    await expect.poll(() => page.value()?.total).toBe(5);
  });

  it('knows only what the test told it', () => {
    TestBed.configureTestingModule({
      providers: [
        provideApiExplorerFakes({
          apiKeys: [apiKeyMother.build({ id: 'demo:9' })],
        }),
      ],
    });

    expect(TestBed.inject(ApiKeyRepositoryFake).getApiKeys()).toMatchObject([
      { id: 'demo:9' },
    ]);
  });

  it('can be told to fail', async () => {
    TestBed.configureTestingModule({ providers: [provideApiExplorerFakes()] });
    TestBed.inject(ApiKeyRepositoryFake).refuse(503);

    await expect(
      TestBed.inject(ApiKeyRepository).get('demo:1'),
    ).rejects.toMatchObject({ status: 503 });
  });
});
