import { Service, inject } from '@angular/core';
import { KindLoader } from '@marketplace/core/kinds/data-access';
import type { Client } from '@marketplace/entities/client/model';
import { ClientRepository } from './client-repository';

/** Loads clients for a page, and follows what is asked for. */
@Service()
export class ClientLoader extends KindLoader<Client> {
  protected readonly repository = inject(ClientRepository);
}
