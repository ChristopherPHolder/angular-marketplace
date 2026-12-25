import { Service, inject } from '@angular/core';
import { KindLoader } from '@marketplace/core/kinds/data-access';
import type { ApiRequest } from '@marketplace/entities/api-request/model';
import { ApiRequestRepository } from './api-request-repository';

/** Loads requests for a page, and follows what is asked for. */
@Service()
export class ApiRequestLoader extends KindLoader<ApiRequest> {
  protected readonly repository = inject(ApiRequestRepository);
}
