import { Service, inject } from '@angular/core';
import { KindStore } from '@marketplace/core/kinds/data-access';
import { ApiKey, ApiKeyDraft } from '@marketplace/entities/api-key/model';
import {
  ApiKeyLoader,
  ApiKeyRepository,
} from '@marketplace/entities/api-key/data-access';

/** The keys that let programs in. */
@Service()
export class ApiKeysStore extends KindStore<ApiKey, ApiKeyDraft> {
  protected readonly domain = 'developers/api-keys';
  protected readonly loader = inject(ApiKeyLoader);
  protected readonly repository = inject(ApiKeyRepository);
  protected override readonly moves = ['revoked'] as const;
}
