import { randomUUID } from 'node:crypto';
import { Context, DateTime, Effect, Layer } from 'effect';
import { Body } from '@marketplace/server/http';
import { KeptData } from '@marketplace/server/storage';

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
const MOST = 5000;

/** What people asked for, in every market. */
export class RequestStore extends Context.Service<
  RequestStore,
  {
    /** Without a person nobody can read it back. */
    readonly add: (
      market: string,
      personId: string | undefined,
      asked: NewRequest,
    ) => Effect.Effect<SentRequest>;
    /** The newest first. */
    readonly of: (
      market: string,
      personId: string,
      kind?: string,
    ) => Effect.Effect<readonly SentRequest[]>;
  }
>()('marketplace/server/requests/RequestStore') {
  static readonly layer = Layer.effect(
    RequestStore,
    Effect.gen(function* () {
      const saved = (yield* KeptData).records<SavedRequest>('requests');
      let kept: readonly SavedRequest[] = saved
        .entries()
        .map(([, one]) => one)
        .reverse();

      return RequestStore.of({
        add: Effect.fn('RequestStore.add')(function* (
          market,
          personId,
          { kind, about, answers },
        ) {
          const request: SentRequest = {
            id: randomUUID(),
            kind,
            ...(about ? { about } : {}),
            answers,
            status: 'sent',
            sentAt: DateTime.formatIso(yield* DateTime.now),
          };
          const added = { market, personId, request };
          saved.set(request.id, added);
          const all = [added, ...kept];
          for (const old of all.slice(MOST)) saved.delete(old.request.id);
          kept = all.slice(0, MOST);
          return request;
        }),
        of: (market, personId, kind) =>
          Effect.sync(() =>
            kept
              .filter(
                (one) =>
                  one.market === market &&
                  one.personId === personId &&
                  (!kind || one.request.kind === kind),
              )
              .map(({ request }) => request),
          ),
      });
    }),
  );
}
