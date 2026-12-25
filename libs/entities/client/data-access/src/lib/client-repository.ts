import { Service } from '@angular/core';
import { KindRepository } from '@marketplace/core/kinds/data-access';
import {
  Client,
  ClientDraft,
  CLIENT_KIND,
} from '@marketplace/entities/client/model';

/** The clients of the current market, from our own backend. */
@Service()
export class ClientRepository extends KindRepository<Client, ClientDraft> {
  readonly kind = CLIENT_KIND;
}
