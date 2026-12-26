import { Effect } from 'effect';
import { HttpClientRequest, HttpClientResponse } from 'effect/http';
import {
  ProviderAccount,
  ProviderResponse,
  SourceError,
  SourceUnavailable,
  everyPage,
} from '@marketplace/core/sources/util';
import type {
  ContentSystemInputs,
  ContentSystemRecords,
  ContentSystemResource,
} from './content-system-records';

interface Answer {
  readonly data?: unknown;
  readonly errors?: readonly [
    {
      readonly status: number;
      readonly message: string;
      readonly retryIn?: number;
    },
  ];
}

/**
 * Has a single address for everything, and always answers with a 200. Whether it worked
 * stands inside the answer.
 */
export class ContentSystemAccount extends ProviderAccount {
  readonly provider = 'content system';
  protected readonly address = 'https://content.invalid/v4';

  protected headersOf(key: string) {
    return { Authorization: `Bearer ${key}` };
  }

  protected reasonIn({ message }: { message?: string }) {
    return message;
  }

  /** Everything of one kind, however many pages that takes. */
  all<R extends ContentSystemResource>(
    resource: R,
  ): Effect.Effect<readonly ContentSystemRecords[R][], SourceError> {
    return everyPage(0, (after) =>
      this.answerTo<{
        readonly items: readonly ContentSystemRecords[R][];
        readonly next: number | null;
      }>({ action: 'list', type: resource, after }),
    );
  }

  one<R extends ContentSystemResource>(
    resource: R,
    id: string,
  ): Effect.Effect<ContentSystemRecords[R] | undefined, SourceError> {
    return Effect.map(
      this.answerTo<ContentSystemRecords[R] | null>({
        action: 'get',
        type: resource,
        id,
      }),
      (found) => found ?? undefined,
    );
  }

  create<R extends keyof ContentSystemInputs>(
    type: R,
    fields: ContentSystemInputs[R],
  ): Effect.Effect<ContentSystemRecords[R], SourceError> {
    return this.answerTo({ action: 'create', type, fields });
  }

  change<R extends keyof ContentSystemInputs>(
    type: R,
    id: string,
    fields: ContentSystemInputs[R],
  ): Effect.Effect<ContentSystemRecords[R], SourceError> {
    return this.answerTo({ action: 'update', type, id, fields });
  }

  remove(
    type: keyof ContentSystemInputs,
    id: string,
  ): Effect.Effect<void, SourceError> {
    return Effect.asVoid(this.answerTo({ action: 'delete', type, id }));
  }

  /** What the app says in a language, by the English text. Nothing when nobody translated it. */
  texts(
    language: string,
  ): Effect.Effect<Readonly<Record<string, string>> | null, SourceError> {
    return this.answerTo({ action: 'texts', language });
  }

  private answerTo<T>(question: object): Effect.Effect<T, SourceError> {
    return this.ask('POST', `/${this.market}`, question);
  }

  /** Brings what stands inside the answer out, where everybody else has it. */
  protected override reachOut(
    request: HttpClientRequest.HttpClientRequest,
  ): Effect.Effect<ProviderResponse, SourceUnavailable> {
    return Effect.flatMap(super.reachOut(request), (response) =>
      // Not from the content system then, but from something on the way to it.
      this.isFine(response)
        ? Effect.map(this.read<Answer>(response), (answer) =>
            HttpClientResponse.fromWeb(request, outside(answer)),
          )
        : Effect.succeed(response),
    );
  }
}

function outside({ data, errors }: Answer): Response {
  if (!errors) return Response.json(data);
  const [{ status, message, retryIn = 1 }] = errors;
  return Response.json(
    { message },
    { status, headers: { 'Retry-After': String(retryIn) } },
  );
}
