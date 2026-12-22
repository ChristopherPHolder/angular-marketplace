import { ApiError } from '@marketplace/core/api/util';
import type {
  SupportToolInputs,
  SupportToolRecords,
  SupportToolResource,
} from './support-tool-records';

/** How to get there. Replaced in tests, and by a stand-in in the demo. */
export interface Reach {
  readonly fetch: typeof globalThis.fetch;
  readonly key: string;
  readonly wait: (milliseconds: number) => Promise<void>;
  readonly now: () => Date;
}

const ADDRESS = 'https://support.invalid/api/v2';
/** Trying more often only makes a busy system busier. */
const ATTEMPTS = 3;

/** `<https://…?page=3>; rel="next"`, as a path of ours. */
function nextIn(link: string | null): string | undefined {
  const [, address] = /<([^>]+)>;\s*rel="next"/.exec(link ?? '') ?? [];
  return address?.replace(ADDRESS, '');
}

/**
 * Lists are bare lists: where the next page is stands in the `Link` header, as in many
 * older systems.
 */
export class SupportToolAccount {
  constructor(
    private readonly market: string,
    private readonly reach: Reach,
  ) {}

  /** Everything of one kind, however many pages that takes. */
  async all<R extends SupportToolResource>(
    resource: R,
  ): Promise<readonly SupportToolRecords[R][]> {
    const found: SupportToolRecords[R][] = [];
    let path: string | undefined = `${this.path(resource)}?per_page=40`;
    while (path) {
      const response = await this.send('GET', path);
      found.push(
        ...((await response.json()) as readonly SupportToolRecords[R][]),
      );
      path = nextIn(response.headers.get('Link'));
    }
    return found;
  }

  async one<R extends SupportToolResource>(
    resource: R,
    id: string,
  ): Promise<SupportToolRecords[R] | undefined> {
    try {
      return await this.read<R>(
        await this.send('GET', this.path(resource, id)),
      );
    } catch (error) {
      if (error instanceof ApiError && error.isMissing) return undefined;
      throw error;
    }
  }

  async create<R extends keyof SupportToolInputs>(
    resource: R,
    input: SupportToolInputs[R],
  ): Promise<SupportToolRecords[R]> {
    return this.read<R>(await this.send('POST', this.path(resource), input));
  }

  async change<R extends keyof SupportToolInputs>(
    resource: R,
    id: string,
    input: SupportToolInputs[R],
  ): Promise<SupportToolRecords[R]> {
    return this.read<R>(await this.send('PUT', this.path(resource, id), input));
  }

  private path(resource: SupportToolResource, id?: string): string {
    return `/${this.market}/${resource}${id ? `/${encodeURIComponent(id)}` : ''}`;
  }

  private async read<R extends SupportToolResource>(
    response: Response,
  ): Promise<SupportToolRecords[R]> {
    const answer = (await response.json()) as SupportToolRecords[R];
    return answer;
  }

  /** Waits when they ask for it, and tells what went wrong in our terms. */
  private async send(
    method: string,
    path: string,
    body?: unknown,
  ): Promise<Response> {
    for (let attempt = 1; ; attempt++) {
      const response = await this.ask(method, path, body);
      if (response.ok) return response;

      if (response.status === 429 && attempt < ATTEMPTS) {
        await this.reach.wait(
          Number(response.headers.get('Retry-After') ?? 60) * 1000,
        );
        continue;
      }
      const answer = (await response.json().catch(() => ({}))) as {
        description?: string;
      };
      throw new ApiError(
        ourStatus(response.status),
        answer.description ?? 'The support tool refused, and didn’t say why',
      );
    }
  }

  private async ask(
    method: string,
    path: string,
    body?: unknown,
  ): Promise<Response> {
    return this.reachOut(path, {
      method,
      headers: {
        Authorization: `Basic ${btoa(`${this.reach.key}:x`)}`,
        ...(body !== undefined && { 'Content-Type': 'application/json' }),
      },
      ...(body !== undefined && { body: JSON.stringify(body) }),
    });
  }

  private async reachOut(path: string, init: RequestInit): Promise<Response> {
    try {
      return await this.reach.fetch(ADDRESS + path, init);
    } catch {
      throw new ApiError(0, 'The support tool doesn’t answer');
    }
  }
}

/** A wrong key is our problem, and nothing a visitor could solve by signing in. */
function ourStatus(status: number): number {
  if (status === 401 || status === 403 || status >= 500) return 502;
  if (status === 429) return 503;
  return status === 400 ? 422 : status;
}
