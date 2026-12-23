import { randomUUID } from 'node:crypto';
import { Body } from '@marketplace/server/http';
import { Records } from '@marketplace/toolkit/storage';

/** What somebody asked for with a form that isn't about an entity. */
export interface SentRequest {
  readonly id: string;
  /** Where it was asked, such as `product/bookings/time-slots`. */
  readonly kind: string;
  /** The listing it is about. */
  readonly about?: string;
  readonly answers: Body;
  readonly status: 'sent';
  readonly sentAt: string;
}

export type NewRequest = Pick<SentRequest, 'kind' | 'about' | 'answers'>;

export interface SavedRequest {
  readonly market: string;
  readonly personId: string | undefined;
  readonly request: SentRequest;
}

/** Only the last ones, so nobody can fill it up. */
export class RequestStore {
  private kept: readonly SavedRequest[] = [];

  constructor(
    private readonly max = 5000,
    private readonly saved?: Records<SavedRequest>,
  ) {
    this.kept = (saved?.entries() ?? []).map(([, one]) => one).reverse();
  }

  /** Without a person nobody can read it back. */
  add(
    market: string,
    personId: string | undefined,
    { kind, about, answers }: NewRequest,
  ): SentRequest {
    const request: SentRequest = {
      id: randomUUID(),
      kind,
      ...(about ? { about } : {}),
      answers,
      status: 'sent',
      sentAt: new Date().toISOString(),
    };
    this.saved?.set(request.id, { market, personId, request });
    const all = [{ market, personId, request }, ...this.kept];
    for (const old of all.slice(this.max)) this.saved?.delete(old.request.id);
    this.kept = all.slice(0, this.max);
    return request;
  }

  /** The newest first. */
  of(market: string, personId: string, kind?: string): readonly SentRequest[] {
    return this.kept
      .filter(
        (one) =>
          one.market === market &&
          one.personId === personId &&
          (!kind || one.request.kind === kind),
      )
      .map(({ request }) => request);
  }
}
