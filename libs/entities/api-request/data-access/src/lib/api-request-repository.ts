import { Service } from '@angular/core';
import { KindRepository } from '@marketplace/core/kinds/data-access';
import {
  ApiRequest,
  ApiRequestDraft,
  API_REQUEST_KIND,
} from '@marketplace/entities/api-request/model';

/** The requests of the current market, from our own backend. */
@Service()
export class ApiRequestRepository extends KindRepository<
  ApiRequest,
  ApiRequestDraft
> {
  readonly kind = API_REQUEST_KIND;
}
