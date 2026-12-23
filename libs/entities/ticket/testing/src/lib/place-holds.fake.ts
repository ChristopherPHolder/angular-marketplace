import {
  EnvironmentProviders,
  Service,
  makeEnvironmentProviders,
} from '@angular/core';
import { ApiError } from '@marketplace/core/api/util';
import type {
  HoldAnswer,
  HoldDetails,
  HoldRequest,
} from '@marketplace/entities/ticket/contract';
import { PlaceHolds } from '@marketplace/entities/ticket/data-access';
import type { Ticket } from '@marketplace/entities/ticket/model';
import { ticketMother } from './ticket.mother';

/** Holds whatever is asked for, except for what `take()` gave to somebody else. */
@Service({ autoProvided: false })
export class PlaceHoldsFake implements Pick<PlaceHolds, keyof PlaceHolds> {
  private readonly taken = new Set<string>();
  private readonly held = new Map<string, readonly Ticket[]>();
  private count = 0;
  /** What was asked for so far. */
  readonly requests: HoldRequest[] = [];

  /** Somebody was faster. */
  take(...placeIds: readonly string[]): void {
    for (const id of placeIds) this.taken.add(id);
  }

  /** As if the minutes had passed. */
  expire(holdCode: string): void {
    this.held.delete(holdCode);
  }

  isHeld(placeId: string): boolean {
    return [...this.held.values()]
      .flat()
      .some((one) => one.placeId === placeId);
  }

  async hold(request: HoldRequest): Promise<HoldAnswer> {
    this.requests.push(request);
    const { eventId, places, reduced = [], keepRest = false } = request;
    const gone = places.filter((id) => this.taken.has(id));
    const wanted = places.filter((id) => !this.taken.has(id));
    if (!wanted.length || (gone.length && !keepRest))
      return { tickets: [], gone };
    const holdCode = `hold-${++this.count}`;
    const tickets = wanted.map((placeId, index) =>
      ticketMother.build({
        id: `demo:${this.count}${index}`,
        eventId,
        placeId,
        placeName: placeId,
        status: 'reserved',
        needsProof: reduced.includes(placeId),
        holdCode,
      }),
    );
    this.held.set(holdCode, tickets);
    return { holdCode, tickets, gone, until: '2026-03-09T12:10:00Z' };
  }

  async release(holdCode: string): Promise<void> {
    this.held.delete(holdCode);
  }

  async confirm(
    holdCode: string,
    { holderNames = [], channel, desk, paidWith }: HoldDetails = {},
  ): Promise<readonly Ticket[]> {
    const tickets = this.held.get(holdCode);
    if (!tickets) throw new ApiError(409, 'These places are free again');
    this.held.delete(holdCode);
    this.take(...tickets.map(({ placeId }) => placeId));
    return tickets.map((one, index) => ({
      ...one,
      status: 'valid',
      channel: channel ?? one.channel,
      desk,
      paidWith,
      holderName: holderNames[index] ?? one.holderName,
    }));
  }
}

export function providePlaceHoldsFake(): EnvironmentProviders {
  return makeEnvironmentProviders([
    PlaceHoldsFake,
    { provide: PlaceHolds, useExisting: PlaceHoldsFake },
  ]);
}
