import { randomUUID } from 'node:crypto';
import { Body } from '@marketplace/server/http';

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

interface Kept {
  readonly market: string;
  readonly personId: string | undefined;
  readonly request: SentRequest;
}

/** In memory, and only the last ones, so nobody can fill it up. */
export class RequestStore {
  private kept: readonly Kept[] = [];

  constructor(private readonly max = 5000) {}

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
    const all = [{ market, personId, request }, ...this.kept];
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
