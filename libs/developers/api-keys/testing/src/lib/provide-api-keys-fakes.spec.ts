import { TestBed } from '@angular/core/testing';
import { ApiKeysStore } from '@marketplace/developers/api-keys/data-access';
import { ApiKeyRepository } from '@marketplace/entities/api-key/data-access';
import {
  ApiKeyRepositoryFake,
  apiKeyMother,
} from '@marketplace/entities/api-key/testing';
import { provideApiKeysFakes } from './provide-api-keys-fakes';

describe(provideApiKeysFakes, () => {
  it('starts with a few aPI keys', async () => {
    TestBed.configureTestingModule({ providers: [provideApiKeysFakes()] });

    const page = TestBed.runInInjectionContext(() =>
      TestBed.inject(ApiKeysStore).list(),
    );

    await expect.poll(() => page.value()?.total).toBe(5);
  });

  it('knows only what the test told it', () => {
    TestBed.configureTestingModule({
      providers: [
        provideApiKeysFakes({
          apiKeys: [apiKeyMother.build({ id: 'demo:9' })],
        }),
      ],
    });

    expect(TestBed.inject(ApiKeyRepositoryFake).getApiKeys()).toMatchObject([
      { id: 'demo:9' },
    ]);
  });

  it('can be told to fail', async () => {
    TestBed.configureTestingModule({ providers: [provideApiKeysFakes()] });
    TestBed.inject(ApiKeyRepositoryFake).refuse(503);

    await expect(
      TestBed.inject(ApiKeyRepository).get('demo:1'),
    ).rejects.toMatchObject({ status: 503 });
  });
});
