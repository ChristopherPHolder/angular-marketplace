import { Service, inject } from '@angular/core';
import { KindStore, moreOf, oneOf } from '@marketplace/core/kinds/data-access';
import {
  ApiRequest,
  ApiRequestDraft,
} from '@marketplace/entities/api-request/model';
import {
  ApiRequestLoader,
  ApiRequestRepository,
} from '@marketplace/entities/api-request/data-access';
import { ApiKeyLoader } from '@marketplace/entities/api-key/data-access';

/** What programs asked for, and what they got. */
@Service()
export class RequestLogStore extends KindStore<ApiRequest, ApiRequestDraft> {
  protected readonly domain = 'developers/request-log';
  protected readonly loader = inject(ApiRequestLoader);
  protected readonly repository = inject(ApiRequestRepository);
  readonly apiKeys = moreOf(ApiKeyLoader);
  readonly apiKey = oneOf(ApiKeyLoader);
}
