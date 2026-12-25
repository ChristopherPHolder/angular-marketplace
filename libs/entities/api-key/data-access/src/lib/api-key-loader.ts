import { Service, inject } from '@angular/core';
import { KindLoader } from '@marketplace/core/kinds/data-access';
import type { ApiKey } from '@marketplace/entities/api-key/model';
import { ApiKeyRepository } from './api-key-repository';

/** Loads api keys for a page, and follows what is asked for. */
@Service()
export class ApiKeyLoader extends KindLoader<ApiKey> {
  protected readonly repository = inject(ApiKeyRepository);
}
