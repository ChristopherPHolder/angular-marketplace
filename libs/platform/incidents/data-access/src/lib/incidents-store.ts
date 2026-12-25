import { Service, inject } from '@angular/core';
import { KindStore } from '@marketplace/core/kinds/data-access';
import { Client, ClientDraft } from '@marketplace/entities/client/model';
import {
  ClientLoader,
  ClientRepository,
} from '@marketplace/entities/client/data-access';

/** When something breaks. */
@Service()
export class IncidentsStore extends KindStore<Client, ClientDraft> {
  protected readonly domain = 'platform/incidents';
  protected readonly loader = inject(ClientLoader);
  protected readonly repository = inject(ClientRepository);
}
