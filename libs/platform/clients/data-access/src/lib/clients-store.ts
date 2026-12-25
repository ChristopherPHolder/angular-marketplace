import { Service, inject } from '@angular/core';
import { KindStore, moreOf, oneOf } from '@marketplace/core/kinds/data-access';
import { Client, ClientDraft } from '@marketplace/entities/client/model';
import {
  ClientLoader,
  ClientRepository,
} from '@marketplace/entities/client/data-access';
import { PackagesStore } from '@marketplace/platform/packages/data-access';
import { MarketLoader } from '@marketplace/entities/market/data-access';

/** Who runs markets on the platform. */
@Service()
export class ClientsStore extends KindStore<Client, ClientDraft> {
  protected readonly domain = 'platform/clients';
  protected readonly loader = inject(ClientLoader);
  protected readonly repository = inject(ClientRepository);
  protected override readonly moves = ['active', 'paused', 'ended'] as const;
  protected override readonly leavesTracesIn = [inject(PackagesStore)];
  readonly markets = moreOf(MarketLoader);
  readonly tradingMarket = oneOf(MarketLoader);
}
