import { ProviderAccount } from '@marketplace/core/sources/util';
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

  protected headersOf() {
    return { Authorization: `Bearer ${this.reach.key}` };
  }

  protected reasonIn({ message }: { message?: string }) {
    return message;
  }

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

  private async ask<T>(question: object): Promise<T> {
    const response = await this.send('POST', `/${this.market}`, question);
    return (await response.json()) as T;
  }

  /** Brings what stands inside the answer out, where everybody else has it. */
  protected override async reachOut(
    path: string,
    init: RequestInit,
  ): Promise<Response> {
    const response = await super.reachOut(path, init);
    const { data, errors } = (await response.json()) as Answer;
    if (!errors) return Response.json(data);
    const [{ status, message, retryIn = 1 }] = errors;
    return Response.json(
      { message },
      { status, headers: { 'Retry-After': String(retryIn) } },
    );
  }
}
