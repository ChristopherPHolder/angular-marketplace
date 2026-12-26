import { Service, inject } from '@angular/core';
import { KindStore } from '@marketplace/core/kinds/data-access';
import { ApiKey, ApiKeyDraft } from '@marketplace/entities/api-key/model';
import {
  ApiKeyLoader,
  ApiKeyRepository,
} from '@marketplace/entities/api-key/data-access';

/** Trying a request before writing any code. */
@Service()
export class ApiExplorerStore extends KindStore<ApiKey, ApiKeyDraft> {
  protected readonly domain = 'developers/api-explorer';
  protected readonly loader = inject(ApiKeyLoader);
  protected readonly repository = inject(ApiKeyRepository);
}
