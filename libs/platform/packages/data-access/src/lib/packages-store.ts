import { Service, inject } from '@angular/core';
import { KindStore } from '@marketplace/core/kinds/data-access';
import { Client, ClientDraft } from '@marketplace/entities/client/model';
import {
  ClientLoader,
  ClientRepository,
} from '@marketplace/entities/client/data-access';

/** What clients pay for. */
@Service()
export class PackagesStore extends KindStore<Client, ClientDraft> {
  protected readonly domain = 'platform/packages';
  protected readonly loader = inject(ClientLoader);
  protected readonly repository = inject(ClientRepository);
}
