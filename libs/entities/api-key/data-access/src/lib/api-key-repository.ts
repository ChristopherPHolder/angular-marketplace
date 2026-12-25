import { Service } from '@angular/core';
import { KindRepository } from '@marketplace/core/kinds/data-access';
import {
  ApiKey,
  ApiKeyDraft,
  API_KEY_KIND,
} from '@marketplace/entities/api-key/model';

/** The api keys of the current market, from our own backend. */
@Service()
export class ApiKeyRepository extends KindRepository<ApiKey, ApiKeyDraft> {
  readonly kind = API_KEY_KIND;
}
