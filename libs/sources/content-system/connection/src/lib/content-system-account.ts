import { ApiError } from '@marketplace/core/api/util';
import type {
  ContentSystemInputs,
  ContentSystemRecords,
  ContentSystemResource,
} from './content-system-records';

/** How to get there. Replaced in tests, and by a stand-in in the demo. */
export interface Reach {
  readonly fetch: typeof globalThis.fetch;
  readonly key: string;
  readonly wait: (milliseconds: number) => Promise<void>;
  readonly now: () => Date;
}

const ADDRESS = 'https://content.invalid/v4';
/** Trying more often only makes a busy system busier. */
const ATTEMPTS = 3;

type Answer<T> =
  | { readonly data: T; readonly errors?: undefined }
  | {
      readonly errors: readonly [
        {
          readonly status: number;
          readonly message: string;
          readonly retryIn?: number;
        },
      ];
    };

/**
 * Has a single address for everything, and always answers with a 200. Whether it worked
 * stands inside the answer.
 */
export class ContentSystemAccount {
  constructor(
    private readonly market: string,
    private readonly reach: Reach,
  ) {}

  /** Everything of one kind, however many pages that takes. */
  async all<R extends ContentSystemResource>(
    resource: R,
  ): Promise<readonly ContentSystemRecords[R][]> {
    const found: ContentSystemRecords[R][] = [];
    let after: number | null = 0;
    while (after !== null) {
      const {
        items,
        next,
      }: { items: readonly ContentSystemRecords[R][]; next: number | null } =
        await this.ask({ action: 'list', type: resource, after });
      found.push(...items);
      after = next;
    }
    return found;
  }

  async one<R extends ContentSystemResource>(
    resource: R,
    id: string,
  ): Promise<ContentSystemRecords[R] | undefined> {
    const found = await this.ask<ContentSystemRecords[R] | null>({
      action: 'get',
      type: resource,
      id,
    });
    return found ?? undefined;
  }

  create<R extends keyof ContentSystemInputs>(
    type: R,
    fields: ContentSystemInputs[R],
  ): Promise<ContentSystemRecords[R]> {
    return this.ask({ action: 'create', type, fields });
  }

  change<R extends keyof ContentSystemInputs>(
    type: R,
    id: string,
    fields: ContentSystemInputs[R],
  ): Promise<ContentSystemRecords[R]> {
    return this.ask({ action: 'update', type, id, fields });
  }

  async remove(type: keyof ContentSystemInputs, id: string): Promise<void> {
    await this.ask({ action: 'delete', type, id });
  }

  /** What the app says in a language, by the English text. Nothing when nobody translated it. */
  texts(language: string): Promise<Readonly<Record<string, string>> | null> {
    return this.ask({ action: 'texts', language });
  }

  /** Waits when they ask for it, and tells what went wrong in our terms. */
  private async ask<T>(question: object): Promise<T> {
    for (let attempt = 1; ; attempt++) {
      const response = await this.reachOut(`/${this.market}`, {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${this.reach.key}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(question),
      });
      const answer = (await response.json()) as Answer<T>;
      if (!answer.errors) return answer.data;
      const [{ status, message, retryIn = 1 }] = answer.errors;
      if (status !== 429 || attempt === ATTEMPTS)
        throw new ApiError(ourStatus(status), message);
      await this.reach.wait(retryIn * 1000);
    }
  }

  private async reachOut(path: string, init: RequestInit): Promise<Response> {
    try {
      return await this.reach.fetch(ADDRESS + path, init);
    } catch {
      throw new ApiError(0, 'The content system doesn’t answer');
    }
  }
}

/** A wrong key is our problem, and nothing a visitor could solve by signing in. */
function ourStatus(status: number): number {
  if (status === 401 || status === 403 || status >= 500) return 502;
  if (status === 429) return 503;
  return status === 400 ? 422 : status;
}
