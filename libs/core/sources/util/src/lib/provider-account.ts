import { Clock, Duration, Effect, Redacted } from 'effect';
import {
  Headers,
  HttpClient,
  HttpClientRequest,
  type HttpClientResponse,
  type HttpMethod,
} from 'effect/http';
import type { MarketConfiguration } from '@marketplace/core/configuration/util';
import {
  Conflict,
  Invalid,
  NotFound,
  NotPossible,
  SourceError,
  SourceUnavailable,
} from './source-errors';

/** How to get to a provider. Replaced in tests, and by a stand-in in the demo. */
export interface Reach {
  readonly client: HttpClient.HttpClient;
  /** It never leaves our server. */
  readonly key: Redacted.Redacted<string>;
}

export type ProviderResponse = HttpClientResponse.HttpClientResponse;

export interface ProviderRequest {
  readonly method: HttpMethod.HttpMethod;
  readonly path: string;
  readonly body?: unknown;
  /** The same for every attempt, for providers that promise to do nothing twice. */
  readonly once: string;
}

export interface Pause {
  /** The first is 1. */
  readonly attempt: number;
  /** Some say when they listen again, and not how long that is. */
  readonly now: number;
}

/** Trying more often only makes a busy system busier. */
const ATTEMPTS = 3;

/**
 * What one market has at a provider. Waits when they ask for it, tries again, and tells
 * what went wrong in our terms. How they want to be asked is up to each of them.
 */
export abstract class ProviderAccount {
  /** Where all their paths start. */
  protected abstract readonly address: string;
  /** What we call them, such as `shop system`. */
  abstract readonly provider: string;
  protected readonly contentType: string = 'application/json';
  protected readonly market: string;

  constructor(
    readonly configuration: MarketConfiguration,
    protected readonly reach: Reach,
  ) {
    this.market = configuration.market;
  }

  /** How they want to see our key, or our other credential, and whatever else they ask for. */
  protected abstract headersOf(
    credential: string,
    request: ProviderRequest,
  ): Headers.Input;

  /** Why they refused, wherever that stands in their answer. */
  protected abstract reasonIn(answer: object): string | undefined;

  /** What proves that it is us. For most of them, that is the key itself. */
  protected credential(
    _request: ProviderRequest,
  ): Effect.Effect<string, SourceError> {
    return Effect.succeed(this.key);
  }

  /** How long they want us to wait, in milliseconds. */
  protected pauseIn(response: ProviderResponse, _pause: Pause): number {
    return secondsIn(response, 1);
  }

  protected isFine({ status }: ProviderResponse): boolean {
    return status >= 200 && status < 300;
  }

  /** Whether something changed on our side, so asking again right away can help. */
  protected canAskAgain(_response: ProviderResponse): boolean {
    return false;
  }

  /** For the few places where they want it in an address or a body. */
  protected get key(): string {
    return Redacted.value(this.reach.key);
  }

  /** @param once made up, unless somebody knows a better one */
  protected readonly send = Effect.fnUntraced(function* (
    this: ProviderAccount,
    method: HttpMethod.HttpMethod,
    path: string,
    body?: unknown,
    once: string = crypto.randomUUID(),
  ): Effect.fn.Return<ProviderResponse, SourceError> {
    const request: ProviderRequest = { method, path, body, once };
    for (let attempt = 1; ; attempt++) {
      const response = yield* this.reachOut(
        this.written(request, yield* this.credential(request)),
      );
      if (this.isFine(response)) return response;
      if (attempt < ATTEMPTS) {
        if (this.canAskAgain(response)) continue;
        if (response.status === 429) {
          const now = yield* Clock.currentTimeMillis;
          const pause = this.pauseIn(response, { attempt, now });
          yield* Effect.sleep(Duration.millis(pause));
          continue;
        }
      }
      const answer = yield* Effect.orElseSucceed(response.json, () => null);
      return yield* this.refusal(
        response.status,
        this.reasonIn(Object(answer ?? {})),
      );
    }
  });

  /** Asks, and reads what they say to that. */
  protected ask<T>(
    method: HttpMethod.HttpMethod,
    path: string,
    body?: unknown,
    once?: string,
  ): Effect.Effect<T, SourceError> {
    return Effect.flatMap(this.send(method, path, body, once), (response) =>
      this.read<T>(response),
    );
  }

  /** What stands in an answer. We believe them that it looks like they promised. */
  protected read<T>(
    response: ProviderResponse,
  ): Effect.Effect<T, SourceUnavailable> {
    return Effect.flatMap(this.textOf(response), (text) =>
      Effect.try({
        try: () => JSON.parse(text) as T,
        catch: (cause) => this.unreadable(response, cause),
      }),
    );
  }

  protected textOf(
    response: ProviderResponse,
  ): Effect.Effect<string, SourceUnavailable> {
    return Effect.mapError(response.text, (cause) =>
      this.unreadable(response, cause),
    );
  }

  protected refusal(status: number, reason?: string): SourceError {
    const message =
      reason ?? `The ${this.provider} refused, and didn’t say why`;
    switch (status) {
      case 404:
        return new NotFound({ message });
      case 405:
        return new NotPossible({ message });
      case 409:
        return new Conflict({ message });
      case 400:
      case 422:
        return new Invalid({ message });
      default:
        // Also a wrong key: that is our problem, and nothing a visitor could
        // solve by signing in.
        return new SourceUnavailable({ message, status });
    }
  }

  protected reachOut(
    request: HttpClientRequest.HttpClientRequest,
  ): Effect.Effect<ProviderResponse, SourceUnavailable> {
    return Effect.mapError(
      this.reach.client.execute(request),
      (cause) =>
        new SourceUnavailable({
          message: `The ${this.provider} doesn’t answer`,
          cause,
        }),
    );
  }

  private unreadable({ status }: ProviderResponse, cause: unknown) {
    return new SourceUnavailable({
      message: `Nobody can read what the ${this.provider} answered`,
      status,
      cause,
    });
  }

  private written(
    request: ProviderRequest,
    credential: string,
  ): HttpClientRequest.HttpClientRequest {
    const { method, path, body } = request;
    const empty = HttpClientRequest.make(method)(this.address + path, {
      headers: this.headersOf(credential, request),
    });
    if (body === undefined) return empty;
    // A form says itself what it is.
    return body instanceof URLSearchParams
      ? HttpClientRequest.bodyUrlParams(empty, body)
      : HttpClientRequest.bodyText(
          empty,
          JSON.stringify(body),
          this.contentType,
        );
  }
}

/** What stands in `Retry-After`, in milliseconds. */
export const secondsIn = (
  { headers }: ProviderResponse,
  otherwise: number,
): number => Number(headers['retry-after'] ?? otherwise) * 1000;
