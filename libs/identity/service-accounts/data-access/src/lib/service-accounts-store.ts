import { Service, inject } from '@angular/core';
import { KindStore, moreOf, oneOf } from '@marketplace/core/kinds/data-access';
import { ApiKey, ApiKeyDraft } from '@marketplace/entities/api-key/model';
import {
  ApiKeyLoader,
  ApiKeyRepository,
} from '@marketplace/entities/api-key/data-access';
import { UserLoader } from '@marketplace/entities/user/data-access';

/** Accounts for machines. */
@Service()
export class ServiceAccountsStore extends KindStore<ApiKey, ApiKeyDraft> {
  protected readonly domain = 'identity/service-accounts';
  protected readonly loader = inject(ApiKeyLoader);
  protected readonly repository = inject(ApiKeyRepository);
  protected override readonly moves = ['revoked'] as const;
  readonly users = moreOf(UserLoader);
  readonly user = oneOf(UserLoader);
}
