import { Service, inject } from '@angular/core';
import { ApiClient } from '@marketplace/core/api/util';
import { MarketStore } from '@marketplace/core/configuration/util';
import type {
  HoldAnswer,
  HoldDetails,
  HoldRequest,
  PlaceDesk,
} from '@marketplace/entities/ticket/contract';
import { TICKET_KIND, Ticket } from '@marketplace/entities/ticket/model';

/**
 * Keeps places for a few minutes while somebody pays. The server decides who was first;
 * what a page shows as free is only what was free when it loaded.
 */
@Service()
export class PlaceHolds implements PlaceDesk {
  private readonly api = inject(ApiClient);
  private readonly market = inject(MarketStore);

  async hold(request: HoldRequest): Promise<HoldAnswer> {
    const answer = await this.api.post<HoldAnswer>(this.path(), request);
    return {
      ...answer,
      gone: answer.gone ?? [],
      tickets: readAll(answer.tickets),
    };
  }

  release(holdCode: string): Promise<void> {
    return this.api.delete(this.path(holdCode));
  }

  async confirm(
    holdCode: string,
    details: HoldDetails = {},
  ): Promise<readonly Ticket[]> {
    const { items } = await this.api.post<{
      readonly items: readonly unknown[];
    }>(`${this.path(holdCode)}/tickets`, details);
    return readAll(items);
  }

  private path(holdCode?: string): string {
    const all = `markets/${this.market.configuration().market}/areas/venues/place-holds`;
    return holdCode === undefined
      ? all
      : `${all}/${encodeURIComponent(holdCode)}`;
  }
}

const readAll = (items: readonly unknown[] = []): readonly Ticket[] =>
  items.map(TICKET_KIND.read).filter((one) => one !== undefined);
